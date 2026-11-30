import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { nightSky as nightSkyVariants } from "./variants";

const VARIANTS = ["stars", "eclipse"];
const TONES = ["primary", "violet", "ember", "mint"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const nightSky = defineComponent({
	slug: "night-sky",
	name: "Night Sky",
	description:
		"A dark sky of twinkling stars and meteors, or a glowing eclipse rim, drawn in WebGL.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(nightSkyVariants, ["variant", "tone", "speed", "position"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"`stars` is a twinkling field with meteors; `eclipse` a rim of light rising from below.",
			default: "stars",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token tints the glow.",
			default: "primary",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the sky moves.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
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
			description: "Centred over the sky in white; above the rim for `eclipse`.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn, with no meteor.",
		behaviour: [
			"Stars twinkle at their own rates and a meteor crosses every 6s; the eclipse rim sweeps slowly.",
			"The loop runs at 30fps and pauses off screen and in a hidden tab.",
			"The canvas fades in over the root's dark sky once the first frame is drawn.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "NightSky" },
		svelte: { entry: "NightSky" },
	},
	keywords: [
		"background",
		"night",
		"stars",
		"space",
		"meteor",
		"eclipse",
		"webgl",
		"shader",
	],
});
