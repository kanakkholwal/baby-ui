import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import {
	navigationMenuTriggerStyle as navigationMenuTriggerStyleVariants,
	navigationMenu as navigationMenuVariants,
} from "./variants";

export const navigationMenu = defineComponent({
	slug: "navigation-menu",
	name: "Navigation Menu",
	description:
		"Site navigation with hover and focus triggers and one shared panel that hangs from the bar and resizes to each trigger's content.",
	category: "base",
	status: "beta",
	variants: {
		...variantsOf(navigationMenuVariants, ["variant", "motion"]),
		...variantsOf(navigationMenuTriggerStyleVariants, ["size"]),
	},
	props: [
		{
			name: "variant",
			type: '"default" | "framed"',
			description: "`framed` nests the menu surface inside a soft, elevated outer frame.",
			default: "default",
			control: { kind: "select", options: ["default", "framed"] },
		},
		{
			name: "motion",
			type: '"flip" | "crossfade"',
			description:
				"`flip` tilts the panel in from its trigger and nudges content 1rem; `crossfade` zooms the panel and slides content wide.",
			default: "flip",
			control: { kind: "select", options: ["flip", "crossfade"] },
		},
		{
			name: "value",
			type: "string",
			description: "The open item's value, empty when closed. Bindable.",
			control: { kind: "none" },
		},
		{
			name: "size",
			type: '"sm" | "default"',
			description: "Trigger height and text size, set on NavigationMenuTrigger.",
			default: "default",
			control: { kind: "select", options: ["sm", "default"] },
		},
		{
			name: "variant (NavigationMenuLink)",
			type: '"default" | "link" | "ghost"',
			description:
				"`default` is a panel row with title and description, `link` an accent call to action with a nudging arrow, `ghost` a quiet text link.",
			default: "default",
			control: { kind: "none" },
		},
		{
			name: "viewport",
			type: "boolean",
			description:
				"Svelte only: render the shared panel. Off, each Content opens under its own trigger.",
			default: true,
			control: { kind: "none" },
		},
		{
			name: "align",
			type: '"start" | "center" | "end"',
			description:
				"React only: panel alignment against the bar; Svelte always aligns to its start.",
			default: "start",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"The panel and content fade without tilt, zoom or slide, the panel resizes and moves without easing, and the hover fill jumps instead of gliding.",
		behaviour: [
			"One fill glides under the hovered or focused trigger or link over 250ms and rests on the open trigger; it fades in where it first appears rather than sweeping from a corner.",
			"One panel serves every trigger: it hangs from the bar's start edge and resizes to the open content over 250ms, so moving along the bar reads as one object instead of a panel jumping between triggers.",
			"`flip`: the panel flips in tilted 20 degrees away from its trigger, scaled from 0.94 over 250ms with a 150ms fade, and leaves at 0.96 over 150ms; content cross-slides 1rem the way the pointer travelled.",
			"`crossfade`: the panel zooms in per the anchored-surface contract, and content cross-fades with a 13rem slide.",
		],
	},
	a11y: {
		role: "navigation",
		keyboard: [
			{ keys: ["Arrow keys"], action: "Moves between top-level triggers and links" },
			{ keys: ["Enter", "Space"], action: "Opens a trigger's panel" },
			{ keys: ["Arrow Down"], action: "Moves focus into it" },
			{ keys: ["Escape"], action: "Closes the panel and returns focus to its trigger" },
		],
		notes: [
			"Roving focus, hover intent, dismissal and ARIA state come from Base UI (React) and bits-ui (Svelte).",
			"NavigationMenuLink takes `active` for the current page, which sets aria-current.",
		],
	},
	licenseOrigin: {
		source: "shadcn/ui",
		url: "https://github.com/shadcn-ui/ui",
		license: "MIT",
		copyright: "Copyright (c) 2023 shadcn",
	},
	impl: {
		react: {
			entry: "NavigationMenu",
		},
		svelte: {
			entry: "NavigationMenu",
		},
	},
	keywords: ["navigation", "menu", "navbar", "mega menu", "header", "site nav"],
});
