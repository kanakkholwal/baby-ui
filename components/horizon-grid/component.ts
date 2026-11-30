import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { horizonGrid as horizonGridVariants } from "./variants";

const TONES = ["primary", "violet", "ember", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const horizonGrid = defineComponent({
	slug: "horizon-grid",
	name: "Horizon Grid",
	description:
		"A perspective grid rolling towards the viewer under a glowing horizon, drawn in WebGL.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(horizonGridVariants, ["tone", "speed", "position"]),
	props: [
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token the grid and glow take.",
			default: "primary",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the grid rolls towards the viewer.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "horizon",
			type: "number",
			description: "Horizon height from the top, 0.2 to 0.8 of the field.",
			default: 0.44,
			control: { kind: "number", min: 0.2, max: 0.8, step: 0.02 },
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
			description: "Centred in the sky above the horizon.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn.",
		behaviour: [
			"The grid rolls towards the viewer at 30fps; the loop pauses off screen and in a hidden tab.",
			"Lines thinner than a pixel blend to their mean coverage, so the horizon never shimmers.",
			"The canvas stays transparent until the first frame. Without WebGL nothing is drawn.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "HorizonGrid" },
		svelte: { entry: "HorizonGrid" },
	},
	keywords: [
		"background",
		"grid",
		"horizon",
		"perspective",
		"synthwave",
		"webgl",
		"shader",
	],
});
