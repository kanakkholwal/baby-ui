import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { halftoneField as halftoneFieldVariants } from "./variants";

const VARIANTS = ["ripple", "drift", "dither"];
const TONES = ["primary", "violet", "ember", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const halftoneField = defineComponent({
	slug: "halftone-field",
	name: "Halftone Field",
	description:
		"A grid of ink dots or cells whose size follows a moving field, drawn in WebGL.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(halftoneFieldVariants, ["variant", "tone", "speed", "position"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"`ripple` is two interfering waves; `drift` a rotated print screen; `dither` Bayer cells.",
			default: "ripple",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "Which theme token the ink takes.",
			default: "primary",
			control: { kind: "select", options: TONES },
		},
		{
			name: "speed",
			type: SPEEDS.map((v) => `"${v}"`).join(" | "),
			description: "How fast the field moves.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "cells",
			type: "number",
			description:
				"Cells across the height, 8 to 240. Defaults to 34 for ripple, 46 for drift, 120 for dither.",
			control: { kind: "number", min: 8, max: 240, step: 2 },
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
			"The field moves at 30fps; the loop pauses off screen and in a hidden tab.",
			"The colour is a theme token, resampled on theme change.",
			"The canvas stays transparent until the first frame. Without WebGL nothing is drawn.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "HalftoneField" },
		svelte: { entry: "HalftoneField" },
	},
	keywords: [
		"background",
		"halftone",
		"dither",
		"bayer",
		"dots",
		"ripple",
		"webgl",
		"shader",
	],
});
