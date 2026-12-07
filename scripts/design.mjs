import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { closeBrowser } from "../skills/baby-ui-design/scripts/lib/page.mjs";
import { buildReport, toMarkdown } from "../skills/baby-ui-design/scripts/report.mjs";
import {
	markdown,
	premiumScore,
} from "../skills/baby-ui-premium/scripts/premium-score.mjs";
import { serveBuild } from "./probe/serve.mjs";

const HELP = `Usage: pnpm design:audit <slug ...> [--url=URL] [--jobs=N]
       pnpm design:premium <slug ...> [--url=URL] [--jobs=N] [--manual=purpose:4,ux:4,cohesion:4]

Runs the baby-ui-design audit or the baby-ui-premium score on component pages, writing to
.notes/design/ and .notes/premium/. Without --url it serves the last \`pnpm build\`.
--jobs sets how many components run at once (default 2); each one's checks already share a browser.`;

const [mode, ...rest] = process.argv.slice(2);
const option = (name) =>
	rest
		.find((a) => a.startsWith(`--${name}=`))
		?.split("=")
		.slice(1)
		.join("=");
const slugs = rest.filter((a) => !a.startsWith("--"));
if (!["audit", "premium"].includes(mode ?? "") || !slugs.length) {
	console.log(HELP);
	process.exit(1);
}

const served = option("url") ? null : await serveBuild();
const base = (option("url") ?? served?.url ?? "").replace(/\/$/, "");
const catalog = await (await fetch(`${base}/catalog.json`)).json();
const manual = Object.fromEntries(
	(option("manual") ?? "")
		.split(",")
		.filter(Boolean)
		.map((p) => [p.split(":")[0], Number(p.split(":")[1])]),
);
const out = option("out") ?? join(".notes", mode === "audit" ? "design" : "premium");
mkdirSync(out, { recursive: true });
let failed = 0;
const jobs = Math.max(1, Number(option("jobs")) || 2);

async function run(slug) {
	const item = catalog.find((c) => c.slug === slug);
	if (!item) return { line: `Not in the catalog: ${slug}`, failed: true };
	const url = `${base}${item.href}`;
	const selector = "[data-demo-canvas]";
	if (mode === "audit") {
		const sources = [`components/${slug}`, `pro/components/${slug}`];
		const r = await buildReport({
			source: sources.filter((s) => existsSync(s)),
			urls: [url],
			selector,
		});
		writeFileSync(join(out, `${slug}.md`), toMarkdown(r));
		return {
			line: `${String(r.score).padStart(3)}/100  ${r.blockers} blocker(s)  ${slug}`,
			failed: r.blockers > 0,
		};
	}
	const r = await premiumScore(url, { selector, manual });
	writeFileSync(join(out, `${slug}.json`), JSON.stringify(r, null, "	"));
	writeFileSync(join(out, `${slug}.md`), markdown(r));
	return {
		line: `${r.verdict.padEnd(8)} ${r.rows.map((row) => row.score ?? "-").join(" ")}  ${slug}`,
		failed: r.verdict === "Block",
	};
}

// A small pool: results print in the order given, as each one's turn comes up.
const results = slugs.map(() => Promise.withResolvers());
let next = 0;
const workers = Array.from({ length: Math.min(jobs, slugs.length) }, async () => {
	while (next < slugs.length) {
		const i = next++;
		results[i].resolve(
			await run(slugs[i]).catch((error) => ({
				line: `${slugs[i]}: ${error.message}`,
				failed: true,
			})),
		);
	}
});
for (const { promise } of results) {
	const result = await promise;
	console.log(result.line);
	if (result.failed) failed++;
}
await Promise.all(workers);
await closeBrowser();
served?.close();
process.exit(failed ? 1 : 0);
