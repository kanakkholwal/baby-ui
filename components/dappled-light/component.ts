import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { dappledLight as dappledLightVariants } from "./variants";

const TONES = ["primary", "violet", "ember", "mint"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const dappledLight = defineComponent({
	slug: "dappled-light",
	name: "Dappled Light",
	description:
		"Sunlight falling through swaying leaves onto a shaded floor, drawn in WebGL.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(dappledLightVariants, ["tone", "speed", "position"]),
	props: [
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token colours the light.",
			default: "mint",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the leaves sway.",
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
			description: "Centred over the light in white.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn.",
		behaviour: [
			"The canopy sways on two slow sines at 30fps; the loop pauses off screen and in a hidden tab.",
			"The light colour is a theme token, resampled on theme change.",
			"The canvas fades in over the root's shade once the first frame is drawn.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "DappledLight" },
		svelte: { entry: "DappledLight" },
	},
	keywords: ["background", "light", "leaves", "sunlight", "nature", "webgl", "shader"],
});
