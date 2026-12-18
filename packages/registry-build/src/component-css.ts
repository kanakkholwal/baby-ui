import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import postcss, { type AtRule, type Rule } from "postcss";

type Css = { [key: string]: string | Css };

const tokensDir = dirname(
	createRequire(import.meta.url).resolve("@baby-ui/tokens/theme.css"),
);

const CLASS = /\.([a-zA-Z][\w-]*)/g;

function classesOf(selector: string): string[] {
	return [...selector.matchAll(CLASS)].map((m) => m[1] as string);
}

/** Whether `name` appears as a whole keyframes name; `_` may follow it inside an arbitrary value. */
function namedIn(source: string, name: string): boolean {
	const escaped = name.replace(/[-\\^$.*+?()[\]{}|]/g, "\\$&");
	return new RegExp(`(^|[^\\w-])${escaped}(?![A-Za-z0-9-])`).test(source);
}

function decls(node: Rule | AtRule): Css {
	const out: Css = {};
	node.each((child) => {
		if (child.type === "decl") out[child.prop] = child.value.replace(/\s+/g, " ");
		else if (child.type === "rule" || child.type === "atrule") {
			out[child.type === "rule" ? child.selector : `@${child.name} ${child.params}`] =
				decls(child);
		}
	});
	return out;
}

let parsed: Promise<postcss.Root> | undefined;

/**
 * The motion.css rules a component's own files reference, with the keyframes those rules
 * animate with, so `shadcn add` writes exactly the CSS that component needs.
 */
export async function cssFor(sources: string[]): Promise<Css | undefined> {
	parsed ??= readFile(resolve(tokensDir, "motion.css"), "utf8").then((raw) =>
		postcss.parse(raw.replace(/\r\n/g, "\n")),
	);
	const root = await parsed;
	// A class counts as used when it appears as a whole [\w-] run in the sources.
	const tokens = new Set(sources.join("\n").match(/[\w-]+/g));
	const used = (selector: string) => classesOf(selector).some((c) => tokens.has(c));

	const out: Css = {};
	const animations = new Set<string>();
	const keyframes = new Map<string, Css>();

	const noteAnimations = (rule: Rule) => {
		rule.walkDecls(/^animation(-name)?$/, (decl) => {
			for (const word of decl.value.split(/[\s,]+/)) animations.add(word);
		});
	};

	root.each((node) => {
		if (node.type === "atrule" && node.name === "keyframes") {
			keyframes.set(node.params, decls(node));
			return;
		}
		if (node.type === "rule") {
			if (!used(node.selector)) return;
			out[node.selector.replace(/\s+/g, " ")] = decls(node);
			noteAnimations(node);
			return;
		}
		if (node.type === "atrule" && (node.name === "media" || node.name === "supports")) {
			const inner: Css = {};
			node.each((child) => {
				if (child.type !== "rule" || child.selector === ":root" || !used(child.selector))
					return;
				inner[child.selector.replace(/\s+/g, " ")] = decls(child);
				noteAnimations(child);
			});
			if (Object.keys(inner).length) out[`@${node.name} ${node.params}`] = inner;
		}
	});

	// Tailwind-only animations (`animate-[otp-shake_240ms_…]`) name their keyframes in a class, not a rule.
	const source = sources.join("\n");
	for (const name of keyframes.keys()) if (namedIn(source, name)) animations.add(name);

	if (!Object.keys(out).length && ![...animations].some((n) => keyframes.has(n)))
		return undefined;
	// A named layer first seen after Tailwind's keeps today's rank over utilities, yet stays
	// identifiable and loses to the host's unlayered CSS. `components` would rank below utilities.
	const layered: Css = Object.keys(out).length
		? { [`@layer ${COMPONENT_LAYER}`]: out }
		: {};
	for (const name of animations) {
		const frames = keyframes.get(name);
		if (frames) layered[`@keyframes ${name}`] = frames;
	}
	return layered;
}

/** The cascade layer every item's component CSS installs into. */
export const COMPONENT_LAYER = "baby-ui";

/** The `css` object as a stylesheet, for the Manual install view. */
export function cssText(css: Css | undefined, depth = 0): string {
	if (!css) return "";
	const pad = "\t".repeat(depth);
	return Object.entries(css)
		.map(([k, v]) =>
			typeof v === "string"
				? `${pad}${k}: ${v};`
				: `${pad}${k} {\n${cssText(v, depth + 1)}\n${pad}}`,
		)
		.join(depth === 0 ? "\n\n" : "\n");
}
