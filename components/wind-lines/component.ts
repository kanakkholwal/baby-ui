import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { windLines as windLinesVariants } from "./variants";

const TONES = ["primary", "violet", "ember", "mono"];
const SPEEDS = ["slow", "normal", "fast"];
const POSITIONS = ["absolute", "fixed"];

export const windLines = defineComponent({
	slug: "wind-lines",
	name: "Wind Lines",
	description:
		"Bending streamlines that brighten where gusts pass along them, drawn in WebGL.",
	category: "backgrounds",
	status: "stable",
	variants: variantsOf(windLinesVariants, ["tone", "speed", "position"]),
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
			description: "How fast the gusts travel.",
			default: "normal",
			control: { kind: "select", options: SPEEDS },
		},
		{
			name: "lanes",
			type: "number",
			description: "Streamlines across the height, 4 to 48.",
			default: 15,
			control: { kind: "number", min: 4, max: 48, step: 1 },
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
			description: "Centred above the lines, over a soft clearing.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "One still frame is drawn.",
		behaviour: [
			"Lanes bend slowly and gusts run along each lane at its own speed, at 30fps.",
			"The loop pauses off screen and in a hidden tab; the colour resamples on theme change.",
			"The canvas stays transparent until the first frame. Without WebGL nothing is drawn.",
		],
	},
	a11y: {
		keyboard: [],
		notes: ["The canvas is aria-hidden; children stay in the normal reading order."],
	},
	impl: {
		react: { entry: "WindLines" },
		svelte: { entry: "WindLines" },
	},
	keywords: ["background", "wind", "flow", "streamlines", "lines", "webgl", "shader"],
});
