import type { Component } from "svelte";
import type { BadgeVariant } from "../../badge/variants";

export type DocsNavIcon = Component<{
	size?: number;
	class?: string;
	"aria-hidden"?: boolean;
}>;

export interface DocsNavItem {
	href: string;
	label: string;
	/** Additional path prefixes that mark this link current. */
	match?: string[];
	/** Small pill after the label, e.g. a status like "beta". */
	badge?: string;
	/** Badge colour; the Badge default when omitted. */
	badgeVariant?: BadgeVariant;
	/** Show the badge as a coloured dot; its text becomes the hover title and screen-reader label. */
	badgeDot?: boolean;
	/** Quiet text at the row's end, e.g. how many variants the page holds. */
	hint?: string;
	/** What the hint means, for the hover title and screen readers, e.g. "9 layouts, 3 sizes". */
	hintLabel?: string;
	/** A 12px glyph before the hint. */
	hintIcon?: DocsNavIcon;
}

export interface DocsNavSection {
	id: string;
	label: string;
	/** A direct section link. When omitted, the section discloses its items. */
	href?: string;
	/** Additional path prefixes that mark a direct section link current. */
	match?: string[];
	icon?: DocsNavIcon;
	/** Shown beside the section label, e.g. how many links it holds. */
	count?: number | string;
	items?: DocsNavItem[];
}
