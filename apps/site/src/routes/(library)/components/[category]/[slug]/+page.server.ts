import { components, pro } from "virtual:docvia/source";
import type { ComponentSpec, Framework } from "@baby-ui/registry-schema";
import { FRAMEWORKS, TOP_LEVEL_CATEGORIES } from "@baby-ui/registry-schema";
import { error } from "@sveltejs/kit";
import { prepare } from "#lib/docs-nodes.js";
import { highlight, langFor } from "#lib/highlight.js";
import { installArgs } from "#lib/install.js";
import { specHref } from "#lib/registry.js";
import { componentCss, cssNames } from "#lib/registry-items.js";
import { emailRender } from "#lib/server/emails.js";
import {
	adjacentComponents,
	cardItems,
	findSpec,
	freshness,
	indexable,
	lastModified,
	specs,
} from "#lib/server/registry.js";
import { usageSnippet } from "#lib/usage.js";
import type { EntryGenerator, PageServerLoad } from "./$types";

// Listed rather than crawled, so a component nothing links to still gets built. Charts are
// crawled from /charts, which the reroute hook serves at their public URL.
export const entries: EntryGenerator = () =>
	specs
		.filter((spec) => !TOP_LEVEL_CATEGORIES.includes(spec.category))
		.map((spec) => ({ category: spec.category, slug: spec.slug }));

export const load: PageServerLoad = async ({ params }) => {
	const spec = findSpec(params.category, params.slug);
	if (!spec) throw error(404, `No ${params.category} component named "${params.slug}"`);

	// Pro prose is an optional collection: empty unless the Pro submodule is checked out.
	const doc = await (spec.tier === "pro" ? pro : components).getPage([params.slug]);

	const ports = await Promise.all(
		FRAMEWORKS.filter((f) => spec.impl[f]).map(async (framework: Framework) => {
			const snippet = await usageSnippet(spec.slug, framework);
			const usage = snippet
				? {
						path: snippet.path,
						ts: {
							code: snippet.ts,
							lang: langFor(snippet.path),
							html: await highlight(snippet.ts, langFor(snippet.path)),
						},
						js: snippet.js
							? {
									code: snippet.js,
									lang: langFor(snippet.path) === "tsx" ? "jsx" : langFor(snippet.path),
									html: await highlight(
										snippet.js,
										langFor(snippet.path) === "tsx" ? "jsx" : langFor(snippet.path),
									),
								}
							: null,
					}
				: null;
			const dependencies = spec.impl[framework]?.dependencies ?? [];
			const css = await componentCss(spec.slug, framework);
			return {
				framework,
				usage,
				dependencies,
				css: css ? cssNames(css) : [],
			};
		}),
	);

	const email = spec.category === "emails" ? await emailRender(spec.slug) : null;

	const prose = doc ? await prepare(doc, spec.slug) : null;
	// "Use X instead" picks lead the related list, then the rest of the category.
	const instead = spec.guidance.whenNot.flatMap((w) => (w.use ? [w.use] : []));
	const related = [
		...new Set([
			...instead,
			...specs
				.filter((s) => s.category === spec.category && s.slug !== spec.slug)
				.map((s) => s.slug),
		]),
	].slice(0, 6);
	const alternatives = Object.fromEntries(
		specs
			.filter((s) => instead.includes(s.slug))
			.map((s) => [s.slug, { name: s.name, href: specHref(s) }]),
	);
	return {
		spec,
		fresh: freshness(spec),
		indexable: indexable(spec),
		modified: lastModified(spec),
		faq: faq(spec, alternatives),
		alternatives,
		related: cardItems(related),
		adjacent: adjacentComponents(spec.category, spec.slug),
		ports,
		email: email && { slug: email.slug, react: email.react, svelte: email.svelte },
		prose: prose?.content ?? null,
		proseHeadings: prose?.headings ?? [],
	};
};

type Faq = { question: string; answer: string; markdown: string };

/** Questions answered only from the spec, so the FAQ never says more than the page does. */
function faq(
	spec: ComponentSpec,
	alternatives: Record<string, { name: string; href: string }>,
): Faq[] {
	const { name, guidance } = spec;
	const ports = FRAMEWORKS.filter((f) => spec.impl[f]);
	const keyboard = spec.a11y.keyboard.map(
		(k) => `${k.keys.join(" or ")}: ${k.action.replace(/\.?$/, ".")}`,
	);
	const items: (Faq | false)[] = [
		{
			question: `What is ${name}?`,
			answer: spec.description,
			markdown: spec.description,
		},
		guidance.when.length > 0 && {
			question: `When should I use ${name}?`,
			answer: guidance.when.join(" "),
			markdown: guidance.when.map((w) => `- ${w}`).join("\n"),
		},
		guidance.whenNot.length > 0 && {
			question: `When should I not use ${name}?`,
			answer: guidance.whenNot
				.map(({ text, use }) => {
					const alt = use ? alternatives[use] : undefined;
					return alt ? `${text} Use ${alt.name} instead.` : text;
				})
				.join(" "),
			markdown: guidance.whenNot
				.map(({ text, use }) => {
					const alt = use ? alternatives[use] : undefined;
					return `- ${alt ? `${text} Use [${alt.name}](${alt.href}) instead.` : text}`;
				})
				.join("\n"),
		},
		{
			question: `Does ${name} work with React and Svelte?`,
			answer:
				ports.length === FRAMEWORKS.length
					? `Yes. ${name} ships a React and a Svelte version with the same props; React takes className and Svelte takes class.`
					: `${name} ships a ${ports.map((f) => (f === "react" ? "React" : "Svelte")).join(" and ")} version only.`,
			markdown: "",
		},
		spec.tier === "free" && {
			question: `How do I install ${name}?`,
			answer: `Run npx ${installArgs(spec.slug)} in a project with a components.json. The CLI reads it to pick React or Svelte and TypeScript or JavaScript.`,
			markdown: `Run \`npx ${installArgs(spec.slug)}\` in a project with a \`components.json\`. The CLI reads it to pick React or Svelte and TypeScript or JavaScript.`,
		},
		keyboard.length > 0 && {
			question: `What keyboard interactions does ${name} support?`,
			answer: keyboard.join(" "),
			markdown: keyboard.map((k) => `- ${k}`).join("\n"),
		},
	];
	return items
		.filter((item): item is Faq => Boolean(item))
		.map((item) => ({ ...item, markdown: item.markdown || item.answer }));
}
