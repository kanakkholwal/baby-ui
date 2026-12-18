import {
	type Category,
	categoryHref,
	docsPath,
	isCategory,
	TOP_LEVEL_CATEGORIES,
} from "@baby-ui/registry-schema/categories";

type Target = { category: Category; slug?: string };

/**
 * Component URLs that once went live, keyed `<old category>/<old slug>`, mined from git history.
 * A slug with no close successor lands on its category page.
 */
const MOVED: Record<string, Target> = {
	// Renamed or recategorised.
	"advanced/image-composer": { category: "agents", slug: "image-composer" },
	"advanced/image-viewer": { category: "base", slug: "lightbox" },
	"advanced/lightbox": { category: "base", slug: "lightbox" },
	"boilerplate/bento-grid": { category: "blocks", slug: "bento-grid" },
	"boilerplate/fullscreen-nav": { category: "blocks", slug: "fullscreen-nav" },
	"boilerplate/navbar": { category: "blocks", slug: "mega-navbar" },
	"charts/overview-card": { category: "blocks", slug: "overview-card" },
	"charts/score-card": { category: "blocks", slug: "score-card" },
	"charts/stat-card": { category: "blocks", slug: "stat-card" },
	"charts/usage-card": { category: "blocks", slug: "usage-card" },
	// Deleted, or merged into a component that does the same job.
	"advanced/art-gallery": { category: "animated", slug: "infinite-image-field" },
	"agents/chat-composer": { category: "agents", slug: "composer" },
	"agents/response-stream": { category: "agents", slug: "streaming-text" },
	"agents/task-rows": { category: "agents", slug: "task-steps" },
	"agents/thinking-state": { category: "agents", slug: "reasoning" },
	"animated/dock": { category: "animated" },
	"animated/eye-tracking": { category: "animated" },
	"animated/fisheye-infinite-grid": {
		category: "animated",
		slug: "infinite-image-field",
	},
	"animated/layered-stack": { category: "animated", slug: "orbit-card-stack" },
	"animated/mac-keyboard": { category: "animated" },
	"backgrounds/silk-aurora": { category: "backgrounds", slug: "glass-ribbons" },
	"base/color-field": { category: "base", slug: "color-picker" },
	"base/credit-card-input": { category: "base" },
	"base/currency-input": { category: "base", slug: "number-input" },
	"base/gauge": { category: "charts", slug: "gauge-chart" },
	"base/modal": { category: "base", slug: "dialog" },
	"base/money-input": { category: "base", slug: "number-input" },
	"base/reorder-list": { category: "base", slug: "swappable" },
	"base/scrub-field": { category: "base", slug: "number-input" },
	"base/toolbar": { category: "base", slug: "button-group" },
	"blocks/navbar": { category: "blocks", slug: "mega-navbar" },
	"og-images/og-author-profile": { category: "og-images", slug: "og-editorial-bio" },
	"og-images/og-brand": { category: "og-images", slug: "og-wordmark" },
	"og-images/og-landing": { category: "og-images", slug: "og-tilted-screen" },
	"text/counter": { category: "text", slug: "rolling-digits" },
	"text/cycle-text": { category: "text", slug: "text-loop" },
	"text/double-underline": { category: "text", slug: "underline-hover-text" },
	"text/jitter-text": { category: "text" },
	"text/jumping-text": { category: "text", slug: "text-transition" },
	"text/metis-text": { category: "text", slug: "underline-hover-text" },
	"text/scroll-velocity": { category: "text", slug: "text-reel" },
	"text/staggered-letter": { category: "text", slug: "reveal-text" },
	"text/swap-text": { category: "text", slug: "roll-text" },
	"text/text-border-animation": { category: "text", slug: "underline-hover-text" },
	"text/text-explode-imessage": { category: "text" },
	"text/text-flip": { category: "text", slug: "text-loop" },
	"text/text-inertia": { category: "text", slug: "text-repel" },
	"text/ticker": { category: "text", slug: "rolling-digits" },
	"text/typewriter": { category: "text", slug: "typing-text" },
	"text/wave-reveal": { category: "text", slug: "reveal-text" },
};

/** Retired category listings. */
const MOVED_CATEGORIES: Record<string, Category> = { boilerplate: "blocks" };

/** Paths that stopped existing outside the component pages. */
const MOVED_PAGES: Record<string, string> = {
	"/create": "/studio",
	"/docs/index": "/docs",
};

/**
 * Where a dead URL now lives, or undefined for any path that still resolves. Handles
 * `/components/<category>/<slug>`, top-level `/<category>/<slug>` and their `.md` twins.
 */
export function redirectFor(pathname: string): string | undefined {
	if (MOVED_PAGES[pathname]) return MOVED_PAGES[pathname];

	const md = pathname.endsWith(".md");
	const parts = (md ? pathname.slice(0, -3) : pathname).split("/").filter(Boolean);
	const nested = parts[0] === "components";
	const [category, slug, ...rest] = nested ? parts.slice(1) : parts;
	if (!category || rest.length) return undefined;
	const topLevel = isCategory(category) && TOP_LEVEL_CATEGORIES.includes(category);
	if (!nested && !topLevel) return undefined;

	if (!slug) {
		if (md || !nested) return undefined;
		const moved = MOVED_CATEGORIES[category];
		if (moved) return categoryHref(moved);
		// `/components/charts` and `/components/charts/x` are never built; top-level lives at `/charts`.
		return topLevel ? categoryHref(category) : undefined;
	}

	const target = MOVED[`${category}/${slug}`];
	if (target?.slug)
		return `${docsPath({ category: target.category, slug: target.slug })}${md ? ".md" : ""}`;
	if (target) return md ? undefined : categoryHref(target.category);
	return nested && topLevel
		? `${docsPath({ category, slug })}${md ? ".md" : ""}`
		: undefined;
}
