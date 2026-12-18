import { specHref } from "#lib/registry.js";
import { emailRender } from "#lib/server/emails.js";
import {
	cardItems,
	freshness,
	latestNew,
	liveSpecs,
	newFirst,
} from "#lib/server/registry.js";
import type { PageServerLoad } from "./$types";

/** A category tile's sample links: its newest released components, five at most. */
function categoryPicks(): Record<string, { name: string; href: string }[]> {
	const picks: Record<string, { name: string; href: string }[]> = {};
	for (const spec of liveSpecs
		.filter((s) => s.status === "stable" || s.status === "beta")
		.sort(newFirst)) {
		const list = picks[spec.category] ?? [];
		if (list.length < 5) list.push({ name: spec.name, href: specHref(spec) });
		picks[spec.category] = list;
	}
	return picks;
}

/** The showcase grid: one live panel per area, none repeating the hero. */
const GRID = [
	"prism-gradient",
	"voice-orb",
	"notification-stack",
	"composer",
	"github-calendar",
	"dappled-light",
	"dither-wave",
	"light-beam",
	"reaction-bar",
	"collection-surfer",
];

/** Micro-interactions, each one worth trying: a dense grid like a toolbox. */
const MOTION = [
	"confirm-morph",
	"hold-to-confirm",
	"fill-button",
	"theme-toggle",
	"rolling-digits",
	"text-reel",
	"letter-morph",
	"expanding-search",
	"swipe-actions",
	"morph-select",
	"wheel-picker",
	"expanding-button-group",
];

/** The strongest running example per area most libraries skip; the email is Pro, so it shows only when Pro does. */
const OG_SLUG = "og-spotlight";
const BREADTH = ["tool-chips", "sankey-chart", OG_SLUG];

export const load: PageServerLoad = async () => ({
	breadth: cardItems(BREADTH),
	ogSlug: OG_SLUG,
	emailHtml: __SHOW_PRO__
		? (await emailRender("email-newsletter"))?.svelte.html
		: undefined,
	grid: cardItems(GRID),
	categoryPicks: categoryPicks(),
	motion: cardItems(MOTION),
	// Six fills the row at two and three columns.
	fresh: latestNew(6, [...GRID, ...MOTION, ...BREADTH]),
	freshCount: liveSpecs.filter((s) => freshness(s) === "new").length,
});
