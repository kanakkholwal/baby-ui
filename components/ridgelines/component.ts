import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { ridgelines as ridgelinesVariants } from "./variants";

const TONES = ["primary", "violet", "ember", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const ridgelines = defineComponent({
	slug: "ridgelines",
	name: "Ridgelines",
	description:
		"Stacked, rolling ridgelines where nearer ridges hide the ones behind, drawn on a canvas.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(ridgelinesVariants, ["tone", "speed", "position"]),
	props: [
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token the lines take.",
			default: "primary",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the ridges roll.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "rows",
			type: "number",
			description: "How many ridges stack down the field.",
			default: 30,
			control: { kind: "number", min: 8, max: 60, step: 2 },
		},
		{
			name: "position",
			type: POSITIONS.map((v) => `"${v}"`).join(" | "),
			description:
				"`absolute` fills the nearest positioned parent; `fixed` fills the viewport.",
			default: "absolute",
			control: { kind: "none" },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description: "Centred above the ridges, over a soft clearing.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn.",
		behaviour: [
			"Each ridge rolls on three summed sine waves; nearer ridges erase the ones behind.",
			"The loop pauses off screen, in a hidden tab and at speed 0.",
			"The colour is a theme token, resampled on theme change.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "Ridgelines" },
		svelte: { entry: "Ridgelines" },
	},
	keywords: ["background", "ridgelines", "lines", "waves", "mountains", "canvas"],
});
