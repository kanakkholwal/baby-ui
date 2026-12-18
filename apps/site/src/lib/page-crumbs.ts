import type { ComponentSpec } from "@baby-ui/registry-schema";
import type { page } from "$app/state";
import { CATEGORY_LABEL, categoryHref } from "./registry";

export type Crumb = { label: string; href?: string };

const COMPONENTS: Crumb = { label: "Components", href: "/components" };
const PACKS: Crumb = { label: "Packs", href: "/packs" };
const STUDIO: Crumb = { label: "Studio", href: "/studio" };

/** The trail for a library page. Built from the route and its data, so the server renders it too. */
export function pageCrumbs({
	route,
	data,
	url,
}: Pick<typeof page, "route" | "data" | "url">): Crumb[] {
	switch (route.id) {
		case "/(library)/components":
			return [{ label: "Components" }];
		case "/(library)/components/[category]":
			return data.topLevel
				? [{ label: data.label }]
				: [COMPONENTS, { label: data.label }];
		case "/(library)/components/[category]/[slug]": {
			// A failed load (an unknown slug, say) keeps the route id but has no spec.
			const spec: ComponentSpec | undefined = data.spec;
			if (!spec) return [COMPONENTS];
			return [
				{ label: CATEGORY_LABEL[spec.category], href: categoryHref(spec.category) },
				{ label: spec.name },
			];
		}
		case "/(library)/docs/[...slug]":
			return url.pathname === "/docs"
				? [{ label: "Docs" }]
				: [{ label: "Docs", href: "/docs" }, { label: data.page?.data?.title ?? "Docs" }];
		case "/(library)/packs":
			return [{ label: PACKS.label }];
		case "/(library)/packs/[id]":
			return data.pack ? [PACKS, { label: data.pack.label }] : [PACKS];
		case "/(library)/bookmarks":
			return [{ label: "Bookmarks" }];
		case "/(library)/studio":
			return [{ label: STUDIO.label }];
		case "/(library)/studio/background":
			return [STUDIO, { label: "Background" }];
		case "/(library)/studio/chart":
			return [STUDIO, { label: "Chart" }];
		case "/(library)/studio/og":
			return [STUDIO, { label: "OG image" }];
		default:
			return [];
	}
}
