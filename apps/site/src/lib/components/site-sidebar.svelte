<script lang="ts">
import {
	IconAdjustmentsHorizontal,
	IconBackground,
	IconBook,
	IconBookmark,
	IconBox,
	IconChartBar,
	IconComponents,
	IconHandHeart,
	IconLayoutGrid,
	IconMail,
	IconPhoto,
	IconPlayerPlay,
	IconRobot,
	IconStack2,
	IconTypography,
} from "@baby-ui/icons";
import type { Category } from "@baby-ui/registry-schema/categories";
import { DocsNav, type DocsNavSection } from "@baby-ui/svelte/docs-nav";
import { type Component, untrack } from "svelte";
import { bookmarks } from "#lib/bookmarks.svelte.js";
import type { SidebarGroup } from "#lib/registry.js";
import { DOCS_MENU, siteNav } from "#lib/registry.js";
import { page } from "$app/state";
import SiteSearch from "./site-search.svelte";

let {
	groups,
	showSearch = true,
	onNavigate,
}: {
	groups: SidebarGroup[];
	showSearch?: boolean;
	onNavigate?: () => void;
} = $props();

type Icon = Component<{ size?: number; class?: string; "aria-hidden"?: boolean }>;

const CATEGORY_ICON: Record<Category, Icon> = {
	base: IconComponents,
	blocks: IconLayoutGrid,
	advanced: IconStack2,
	animated: IconPlayerPlay,
	agents: IconRobot,
	text: IconTypography,
	backgrounds: IconBackground,
	charts: IconChartBar,
	"og-images": IconPhoto,
	emails: IconMail,
};

const PRIMARY_ICON: Record<string, Icon> = {
	"/components": IconComponents,
	"/docs": IconBook,
	"/packs": IconBox,
	"/studio": IconAdjustmentsHorizontal,
	"/sponsors": IconHandHeart,
};

// Pro stays a label; fresh and status marks are dots, since most rows carry one. Hover names them.
function navBadge(item: SidebarGroup["items"][number]): {
	badge?: string;
	badgeVariant?: "gold" | "info" | "success" | "warning" | "default";
	badgeDot?: boolean;
} {
	if (item.tier === "pro") return { badge: "Pro", badgeVariant: "gold" };
	if (item.fresh === "new") return { badge: "New", badgeVariant: "info", badgeDot: true };
	if (item.fresh === "updated")
		return { badge: "Updated", badgeVariant: "success", badgeDot: true };
	if (item.status === "stable") return {};
	const label = item.status.charAt(0).toUpperCase() + item.status.slice(1);
	return {
		badge: label,
		badgeVariant: item.status === "beta" ? "warning" : "default",
		badgeDot: true,
	};
}

const sections = $derived.by<DocsNavSection[]>(() => {
	const navigation = siteNav(page.data.categories ?? []);
	const find = (href: string) => navigation.find((item) => item.href === href);
	const library = find("/components");
	const packs = find("/packs");
	const studio = find("/studio");
	const sponsors = find("/sponsors");
	const direct = (
		item: (typeof navigation)[number],
		label = item.label,
	): DocsNavSection => ({
		id: item.href,
		label,
		href: item.href,
		match: item.href === "/components" ? undefined : item.match,
		icon: PRIMARY_ICON[item.href],
	});

	return [
		...(library ? [direct(library, "Library")] : []),
		...(packs ? [direct(packs)] : []),
		{
			id: "guides",
			label: "Docs",
			icon: IconBook,
			items: DOCS_MENU.map((item) => ({ href: item.href, label: item.label })),
		},
		...(studio ? [direct(studio)] : []),
		...(sponsors ? [direct(sponsors)] : []),
		{
			id: "/bookmarks",
			label: "Bookmarks",
			href: "/bookmarks",
			icon: IconBookmark,
			count: bookmarks.slugs.length || undefined,
		},
		...groups.map((group) => ({
			id: group.category,
			label: group.label,
			count: group.items.length,
			icon: CATEGORY_ICON[group.category],
			items: group.items.map((item) => ({
				href: item.href,
				label: item.name,
				// Deep components carry a quiet stack and count, so the hidden variants get noticed.
				...(item.depth
					? {
							hint: String(item.depth.total),
							hintLabel: item.depth.label,
							hintIcon: IconStack2,
						}
					: {}),
				...navBadge(item),
			})),
		})),
	];
});

const currentSection = $derived.by(() => {
	const path = page.url.pathname;
	if (path === "/docs" || path.startsWith("/docs/")) return "guides";
	return groups.find((group) =>
		group.items.some((item) => path === item.href || path.startsWith(`${item.href}/`)),
	)?.category;
});

let open = $state<string[]>([]);
let routedPath = "";

$effect(() => {
	const path = page.url.pathname;
	const active = currentSection;
	if (path === routedPath) return;
	routedPath = path;
	const currentOpen = untrack(() => open);
	if (active && !currentOpen.includes(active)) open = [...currentOpen, active];
});
</script>

<div class="flex flex-col gap-3">
	{#if showSearch}<SiteSearch expanded />{/if}
	<DocsNav
		{sections}
		current={page.url.pathname}
		variant="sidebar"
		size="sm"
		connector="curve"
		bind:open
		onNavigate={() => onNavigate?.()}
		label="Site navigation"
	/>
</div>
