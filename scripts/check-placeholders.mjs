import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ROOT, repoPath, sourceFiles } from "./lib/source-files.mjs";

// Decision (product): every text field in a shipped component or demo shows a placeholder,
// so an empty form always hints at the expected input (user, 2026-12-18).
const SOURCE = /\.(tsx|svelte)$/;
const ROOTS = ["components", "packages/demos/src"].map((dir) => join(ROOT, dir));
const TAG =
	/(?<!`)<(Input|Textarea|InputGroupInput|InputGroupTextarea|input|textarea)(?=[\s/>])/g;
const NON_TEXT =
	/\btype=\{?["'](checkbox|radio|file|hidden|range|color|submit|button|reset|image)["']/;
// A wrapper that forwards its own props hands the placeholder to its caller.
const FORWARDS = /\{\s*\.\.\.(props|rest)\s*\}/;

/** The attribute text of the tag opening at `start`, up to its `>` outside braces and quotes. */
function attributes(source, start) {
	let depth = 0;
	let quote = "";
	for (let i = start; i < source.length; i++) {
		const ch = source[i];
		if (quote) {
			if (ch === quote && source[i - 1] !== "\\") quote = "";
		} else if (ch === '"' || ch === "'" || ch === "`") quote = ch;
		else if (ch === "{") depth++;
		else if (ch === "}") depth--;
		else if (ch === ">" && depth === 0) return source.slice(start, i);
	}
	return source.slice(start);
}

const lineOf = (source, index) => source.slice(0, index).split("\n").length;

const problems = [];
for (const file of await sourceFiles(process.argv.slice(2), SOURCE, ROOTS)) {
	const source = await readFile(file, "utf8");
	for (const match of source.matchAll(TAG)) {
		const attrs = attributes(source, match.index + match[0].length);
		if (/\bplaceholder\b/.test(attrs) || NON_TEXT.test(attrs) || FORWARDS.test(attrs))
			continue;
		problems.push(`${repoPath(file)}:${lineOf(source, match.index)} <${match[1]}>`);
	}
}

if (problems.length) {
	console.error("Text fields need a placeholder:");
	for (const p of problems) console.error(`  ${p}`);
	process.exit(1);
}
console.log("Placeholders OK");
