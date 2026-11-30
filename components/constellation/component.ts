import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { constellation as constellationVariants } from "./variants";

const TONES = ["primary", "violet", "ember", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const constellation = defineComponent({
	slug: "constellation",
	name: "Constellation",
	description:
		"Drifting stars linked by hairlines that fade with distance, drawn on a canvas.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(constellationVariants, ["tone", "speed", "position"]),
	props: [
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token the stars and links take.",
			default: "primary",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the stars drift.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "count",
			type: "number",
			description: "How many stars drift across the field.",
			default: 64,
			control: { kind: "number", min: 8, max: 160, step: 8 },
		},
		{
			name: "reach",
			type: "number",
			description: "Longest link drawn between two stars, in CSS px.",
			default: 170,
			control: { kind: "number", min: 40, max: 320, step: 10 },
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
			description: "Centred above the field, over a soft clearing.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn.",
		behaviour: [
			"Each star follows its own slow orbit; links fade in and out as pairs pass within reach.",
			"The loop pauses off screen, in a hidden tab and at speed 0.",
			"The colour is a theme token, resampled on theme change.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "Constellation" },
		svelte: { entry: "Constellation" },
	},
	keywords: ["background", "constellation", "network", "particles", "stars", "canvas"],
});
