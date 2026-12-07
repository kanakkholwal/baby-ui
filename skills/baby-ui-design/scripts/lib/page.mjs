import { launch, openPage } from "./browser.mjs";

// One browser per process: launching Edge for every check cost seconds each, and tabs are isolated
// enough (media, viewport and focus emulation are per tab) to run checks side by side.
let shared;
function sharedBrowser() {
	if (!shared) {
		shared = launch();
		// launch() kills the process on exit already; this closes it when work simply runs out.
		process.once("beforeExit", () => closeBrowser());
	}
	return shared;
}

// Every tab is a full renderer: unbounded, a batch ran the machine out of memory and starved the
// dev server. Extra checks wait; a closing tab hands its slot straight to the next one.
const MAX_TABS = 4;
let openTabs = 0;
const waiting = [];
async function takeTab() {
	if (openTabs < MAX_TABS) openTabs++;
	else await new Promise((resolve) => waiting.push(resolve));
}
function releaseTab() {
	const next = waiting.shift();
	if (next) next();
	else openTabs--;
}

/** Closes the shared browser now, for scripts that exit by hand. */
export async function closeBrowser() {
	const pending = shared;
	shared = undefined;
	if (pending) await (await pending).close();
}

/** Opens `url` in a new tab of the shared browser, optionally dark or with reduced motion, and runs `fn`. */
export async function withPage(
	url,
	{ width = 1280, dark = false, reduce = false, settle = 2500, ready = "body" } = {},
	fn,
) {
	const browser = await sharedBrowser();
	await takeTab();
	const deadline = setTimeout(() => {
		browser.close();
		process.exit(2);
	}, 120_000);
	let page;
	try {
		page = await openPage(browser.port, { width, height: 900 });
		const features = [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }];
		if (reduce) features.push({ name: "prefers-reduced-motion", value: "reduce" });
		await page.send("Emulation.setEmulatedMedia", { features });
		await page.goto(url);
		// Lazy demos show a loader first, sometimes only after a delay, so readiness is checked again
		// after the settle: under parallel load a late loader would otherwise be measured as the demo.
		const isReady = `(() => { const el = document.querySelector(${JSON.stringify(ready)}); return !!el && el.children.length > 0 && !/Loading/.test(el.textContent ?? ""); })()`;
		await page.until(isReady, 30_000);
		await page.wait(settle);
		await page.until(isReady, 30_000);
		// Sites that theme by class (shadcn) ignore the media query, so set the class too.
		await page.evaluate(
			`document.documentElement.classList.toggle("dark", ${dark}); document.documentElement.style.colorScheme = "${dark ? "dark" : "light"}"`,
		);
		await page.wait(300);
		return await fn(page);
	} finally {
		clearTimeout(deadline);
		await page?.close();
		releaseTab();
	}
}

/** In-page helpers, injected once: composited colours and contrast through a 1px canvas. */
export const HELPERS = `(() => {
	if (window.__bui) return;
	const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
	const px = (css, under) => {
		ctx.clearRect(0, 0, 1, 1);
		if (under) { ctx.fillStyle = under; ctx.fillRect(0, 0, 1, 1); }
		ctx.fillStyle = css; ctx.fillRect(0, 0, 1, 1);
		return [...ctx.getImageData(0, 0, 1, 1).data];
	};
	const lum = ([r, g, b]) => [r, g, b].map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
	// The first opaque background up the tree; null when a gradient or image sits in the way.
	const backdrop = (el) => {
		const layers = [];
		for (let n = el; n; n = n.parentElement) {
			const cs = getComputedStyle(n);
			if (cs.backgroundImage !== "none") return null;
			const c = cs.backgroundColor;
			if (c && c !== "transparent" && !/rgba\\(\\s*0,\\s*0,\\s*0,\\s*0\\s*\\)/.test(c)) {
				layers.push(c);
				if (px(c)[3] === 255) break;
			}
		}
		let base = "rgb(255,255,255)";
		if (document.documentElement.classList.contains("dark")) base = getComputedStyle(document.body).backgroundColor || "rgb(0,0,0)";
		return layers.reverse().reduce((under, c) => { const p = px(c, under); return "rgb(" + p[0] + "," + p[1] + "," + p[2] + ")"; }, base);
	};
	const ratio = (fg, bg) => { const a = lum(px(fg, bg)), b = lum(px(bg)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
	const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.05 && !el.closest("[aria-hidden=true],[inert],.sr-only"); };
	const label = (el) => !el ? "(gone)" : (el.getAttribute("data-slot") || el.tagName.toLowerCase()) + (el.id ? "#" + el.id : "") + " \\"" + (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30) + "\\"";
	window.__bui = { backdrop, ratio, visible, label };
})()`;
