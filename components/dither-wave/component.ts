import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { ditherWave as ditherWaveVariants } from "./variants";

const TONES = ["primary", "violet", "ember", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const ditherWave = defineComponent({
	slug: "dither-wave",
	name: "Dither Wave",
	description:
		"A token-coloured sea pouring from the top edge, its crest broken into a dithered dot fringe.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(ditherWaveVariants, ["tone", "speed", "position"]),
	props: [
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token colours the sea.",
			default: "primary",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the tide rises and falls: 12s, 7s or 4s a swell.",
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
			description: "Rendered above the sea; white text sits on its deep band.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "The tide holds still.",
		behaviour: [
			"The sea and its foam rise and fall out of phase on CSS keyframes; only transform animates.",
			"The dither is SVG turbulence thresholded inside a dot-grid mask, drawn once, never scripted.",
			"Colours are theme tokens, so a theme switch recolours it with no script.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The art is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "DitherWave" },
		svelte: { entry: "DitherWave" },
	},
	keywords: ["background", "wave", "dither", "sea", "svg", "hero"],
});
