import { guides } from "virtual:docvia/source";
import { CATEGORIES, CATEGORY, docsPath, FRAMEWORKS } from "@baby-ui/registry-schema";
import { installArgs } from "#lib/install.js";
import { componentMarkdown, guideMarkdown } from "#lib/markdown.js";
import { SITE_URL } from "#lib/seo.js";
import { liveSpecs } from "#lib/server/registry.js";
import type { RequestHandler } from "./$types";

export const prerender = true;

const INTRO = [
	"# Baby UI",
	"",
	"> Baby UI is a library of animated, accessible, copy-paste UI components for React and Svelte.",
	"> Components install as source code into your project, in TypeScript or JavaScript, styled with",
	"> Tailwind CSS and theme tokens. They are shadcn compatible: the CLI reads the same components.json",
	"> as shadcn/ui and shadcn-svelte, and every component is also a registry item those CLIs can add.",
	"> Baby UI is an independent project, not affiliated with shadcn/ui or shadcn-svelte.",
	"",
	"## Install",
	"",
	"```bash",
	`npx ${installArgs("button")}`,
	"```",
	"",
	"Replace `button` with any slug below. The CLI picks React or Svelte, and TypeScript or JavaScript,",
	"from components.json. React and Svelte versions share prop names, except `className` (React) and",
	"`class` (Svelte).",
	"",
	"## Links",
	"",
	`- Index for LLM tools: ${SITE_URL}/llms.txt`,
	`- Every page as markdown: append \`.md\` to a component or docs URL, e.g. ${SITE_URL}/docs/installation.md`,
	`- Sitemap: ${SITE_URL}/sitemap.xml`,
	`- MCP server: ${SITE_URL}/docs/mcp`,
	"",
];

const label = (f: string) => (f === "react" ? "React" : "Svelte");

/** llmstxt.org's full variant: the index, then every guide and component page in markdown. */
export const GET: RequestHandler = async () => {
	const index = CATEGORIES.flatMap((category) => {
		const specs = liveSpecs
			.filter((s) => s.category === category)
			.sort((a, b) => a.name.localeCompare(b.name));
		if (!specs.length) return [];
		return [
			`## ${CATEGORY[category].title}`,
			"",
			...specs.map((s) => {
				const ports = FRAMEWORKS.filter((f) => s.impl[f])
					.map(label)
					.join(", ");
				return `- [${s.name}](${SITE_URL}${docsPath(s)}): ${s.description} (${ports}; markdown: ${SITE_URL}${docsPath(s)}.md)`;
			}),
			"",
		];
	});

	const docs = guides
		.getPages()
		.filter((page) => !page.data.draft)
		.map((page) =>
			guideMarkdown(
				page.slugs.join("/") || "index",
				page.data.title,
				page.data.description,
			),
		);

	const pages: string[] = [];
	for (const spec of liveSpecs) pages.push(await componentMarkdown(spec, liveSpecs));

	const body = [[...INTRO, ...index].join("\n"), ...docs, ...pages].join("\n\n---\n\n");
	return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
