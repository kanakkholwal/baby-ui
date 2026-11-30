import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { auroraFlow as auroraFlowVariants } from "./variants";

const VARIANTS = ["veil", "silk", "borealis"];
const TONES = ["chart", "accent", "ember", "violet", "pearl", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const auroraFlow = defineComponent({
	slug: "aurora-flow",
	name: "Aurora Flow",
	description:
		"Light drifting through a WebGL field, as layered veils, folded silk or borealis curtains, coloured from theme tokens.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(auroraFlowVariants, ["variant", "tone", "speed", "position"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"`veil` drifts layered light along `direction`; `silk` folds lit fabric that blurs into haze; `borealis` hangs curtains over twinkling stars.",
			default: "silk",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Token palette; each tone has a veil, silk and borealis reading.",
			default: "chart",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "Drift rate.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "position",
			type: POSITIONS.map((v) => `"${v}"`).join(" | "),
			description: "Fill the nearest positioned parent, or the viewport.",
			default: "absolute",
			control: { kind: "none" },
		},
		{
			name: "intensity",
			type: "number",
			description: "Veil, fold or curtain strength, 0 to 2.",
			default: 1,
			control: { kind: "number", min: 0, max: 2, step: 0.1 },
		},
		{
			name: "grain",
			type: "number",
			description: "Film grain, 0 to 1. 0.22 for veil, 0.45 for silk, 0.55 for borealis.",
			control: { kind: "number", min: 0, max: 1, step: 0.05 },
		},
		{
			name: "direction",
			type: "number",
			description: "Veil: flow direction in degrees.",
			default: -18,
			control: { kind: "number", min: -180, max: 180, step: 5 },
			showWhen: { variant: ["veil"] },
		},
		{
			name: "interactive",
			type: "boolean",
			description: "Veils bend, folds bow, or curtains stir toward the pointer.",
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
		reducedMotion: "One static frame is drawn and the pointer has no effect.",
		behaviour: [
			"The frame loop pauses while the element is off screen or the tab is hidden.",
			"Colours resolve from theme tokens and resample when the theme changes.",
			"Without WebGL, or after a lost context, a token gradient shows instead.",
		],
	},
	a11y: {
		keyboard: [],
		notes: [
			"The canvas and fallback are aria-hidden; children stay in the reading order.",
		],
	},
	licenseOrigin: {
		source: "componentry",
		url: "https://componentry.dev",
		license: "MIT",
		copyright: "Copyright (c) 2026 Harsh Jadhav",
	},
	impl: {
		react: {
			entry: "AuroraFlow",
		},
		svelte: {
			entry: "AuroraFlow",
		},
	},
	keywords: [
		"background",
		"aurora",
		"borealis",
		"silk",
		"webgl",
		"shader",
		"gradient",
		"hero",
	],
});
