import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { meshGradient as meshGradientVariants } from "./variants";

const VARIANTS = ["smooth", "grain", "dots"];
const TONES = ["chart", "accent", "sunset", "mono"];
const SPEEDS = ["slow", "normal", "fast"];

export const meshGradient = defineComponent({
	slug: "mesh-gradient",
	name: "Mesh Gradient",
	description:
		"Five colour pools drifting on their own slow loops and blending into each other, drawn in WebGL.",
	category: "backgrounds",
	status: "beta",
	variants: variantsOf(meshGradientVariants, ["variant", "tone", "speed", "position"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"Surface finish: `smooth` hides its dither, `grain` adds moving film grain, `dots` shows coarse ordered dots.",
			default: "smooth",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description:
				"Pool colours: the chart palette, the accent hues, a sunset, or greys.",
			default: "chart",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "Flow rate.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "position",
			type: '"absolute" | "fixed"',
			description: "Fill the nearest positioned parent, or the viewport.",
			default: "absolute",
			control: { kind: "none" },
		},
		{
			name: "intensity",
			type: "number",
			description: "Light strength, 0 to 2.",
			default: 1,
			control: { kind: "number", min: 0, max: 2, step: 0.1 },
		},
		{
			name: "interactive",
			type: "boolean",
			description: "The flow swirls round the pointer and settles when it stops.",
			default: true,
			control: { kind: "boolean" },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description: "Content layered above the background.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn and the pointer has no effect.",
		behaviour: [
			"The flow advances 0.22, 0.45 or 0.9 shader seconds per second and never repeats.",
			"Pointer travel builds a swirl that halves about every 0.3s once the pointer stops.",
			"The loop draws at 30fps and pauses off screen or in a hidden tab.",
			"Without WebGL, or after a lost context, a gradient of the tone's colours shows instead.",
		],
	},
	a11y: {
		keyboard: [],
		notes: [
			"The canvas and fallback are aria-hidden; children stay in the reading order.",
		],
	},
	impl: {
		react: { entry: "MeshGradient" },
		svelte: { entry: "MeshGradient" },
	},
	keywords: [
		"background",
		"mesh gradient",
		"gradient",
		"blobs",
		"webgl",
		"shader",
		"hero",
	],
});
