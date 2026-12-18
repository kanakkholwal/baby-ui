import { guides } from "virtual:docvia/source";
import { CATEGORIES, docsPath } from "@baby-ui/registry-schema";
import { PACKS } from "@baby-ui/registry-schema/packs";
import { COLLECTIONS, categoryHref } from "#lib/registry.js";
import { absoluteUrl, SITE_URL } from "#lib/seo.js";
import { indexable, lastModified, liveSpecs } from "#lib/server/registry.js";
import { STUDIOS } from "#lib/studio/studios.js";
import type { RequestHandler } from "./$types";

export const prerender = true;

// Prerendered once at build time: always the real domain, never the machine that built it.
function url(path: string, priority: string, lastmod?: string): string {
	const date = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
	return `<url><loc>${absoluteUrl(SITE_URL, path)}</loc>${date}<priority>${priority}</priority></url>`;
}

const specs = liveSpecs.filter(indexable);

/** The newest change among the given components; a listing is as fresh as what it lists. */
function newest(slugs?: readonly string[]): string | undefined {
	return specs
		.filter((s) => !slugs || slugs.includes(s.slug))
		.flatMap((s) => lastModified(s) ?? [])
		.sort()
		.at(-1);
}

export const GET: RequestHandler = async () => {
	const all = newest();
	const staticPages = [url("/", "1.0", all), url("/components", "0.9", all)];
	const studioPages = [
		url("/studio", "0.8"),
		url("/design-system", "0.7"),
		url("/sponsors", "0.3"),
		...STUDIOS.map((studio) => url(studio.href, "0.8")),
	];

	const categoryPages = [
		...CATEGORIES.flatMap((c) => {
			const slugs = liveSpecs.filter((s) => s.category === c).map((s) => s.slug);
			return slugs.length ? [url(categoryHref(c), "0.7", newest(slugs))] : [];
		}),
		...Object.entries(COLLECTIONS).map(([id, c]) =>
			url(`/${id}`, "0.7", newest(c.slugs)),
		),
		url("/packs", "0.7"),
		...PACKS.map((pack) => url(`/packs/${pack.id}`, "0.7", newest(pack.slugs))),
	];

	const componentPages = specs.map((s) => url(docsPath(s), "0.6", lastModified(s)));

	const docPages = guides
		.getPages()
		.filter((page) => !page.data.draft)
		.map((page) => url(page.url, "0.5"));

	const body = [
		...staticPages,
		...studioPages,
		...categoryPages,
		...componentPages,
		...docPages,
	].join("");

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
		{ headers: { "content-type": "application/xml" } },
	);
};
