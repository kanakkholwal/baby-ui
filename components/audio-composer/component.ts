import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { audioComposer as audioComposerVariants } from "./variants";

const VARIANTS = ["framed", "plain"];

export const audioComposer = defineComponent({
	slug: "audio-composer",
	name: "Audio Composer",
	description:
		"The prompt box of a voice agent: a script of lines, each read by a chosen voice with delivery cues like [laughs] or a pause, line previews, speed, an estimated length and generate.",
	category: "agents",
	status: "beta",
	variants: variantsOf(audioComposerVariants, ["variant"]),
	props: [
		{
			name: "lines / onLinesChange",
			type: "{ id; voice; text; tags }[] / (lines) => void",
			description:
				"The script. `tags` are the `[` cues inside `text` with their offsets; bindable in Svelte.",
			control: { kind: "none" },
		},
		{
			name: "voices",
			type: "{ id: string; name: string; hint?: string }[]",
			description: "Who can read a line. A new line goes to whoever did not speak last.",
			required: true,
			control: { kind: "none" },
		},
		{
			name: "tags",
			type: "{ id; label; hint?; seconds? }[]",
			description:
				"Delivery cues offered after `[`. `seconds` adds to the length estimate, as a pause does.",
			control: { kind: "none" },
		},
		{
			name: "speed / speeds",
			type: "number / number[]",
			description: "Reading rate and its choices. Pair with `onSpeedChange`.",
			default: "1",
			control: { kind: "none" },
		},
		{
			name: "playing / onPreview / onStopPreview",
			type: "string / (line) => void / () => void",
			description:
				"The previewed line's id and its handlers; each line shows play only when `onPreview` is set.",
			control: { kind: "none" },
		},
		{
			name: "onGenerate",
			type: "(lines, options: { speed: number }) => void",
			description: "Every line with words, in order, and the speed.",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: '"idle" | "sending" | "thinking" | "streaming" | "error"',
			description:
				"As in Composer: while busy the script locks and generate becomes stop.",
			default: "idle",
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: VARIANTS.map((value) => `"${value}"`).join(" | "),
			description:
				"`framed` is Composer's rim around a body; `plain` a single card for a chat turn.",
			default: "framed",
			control: { kind: "select", options: VARIANTS },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "New lines appear without rising; the preview bars hold still.",
		behaviour: [
			"A new line rises in a few pixels and takes focus.",
			"The line being previewed shows three bars in place of play.",
		],
	},
	a11y: {
		keyboard: [
			{ keys: ["Enter"], action: "Start the next line" },
			{
				keys: ["Backspace"],
				action: "On an empty line, remove it and focus the one before",
			},
			{ keys: ["Ctrl", "Enter"], action: "Generate (Cmd+Enter on a Mac)" },
			{ keys: ["["], action: "Offer delivery cues" },
		],
		notes: [
			"The script is an ordered list; each field is named by its line number and voice.",
			"Voice, play and remove are real buttons named for their line; play is a toggle.",
		],
	},
	guidance: {
		when: [
			"Text-to-speech in agent apps: podcasts, ads, narration and dialogue with more than one voice.",
		],
		whenNot: [
			{ text: "A text-only chat box.", use: "composer" },
			{ text: "Choosing one voice on its own.", use: "voice-picker" },
		],
		responsive: [
			"Voice names truncate; remove shows on hover or focus and always on touch.",
		],
		performance: [
			"The length estimate is a word count; nothing is measured on keystrokes.",
		],
		ai: [
			"Compose AudioComposerScript with an AudioComposerLine per line, AudioComposerAddLine, then a ComposerFooter with AudioComposerSpeed, AudioComposerLength, a ComposerModelPicker and ComposerSubmit.",
		],
	},
	impl: {
		react: { entry: "AudioComposer" },
		svelte: { entry: "AudioComposer" },
	},
	keywords: [
		"audio",
		"speech",
		"tts",
		"voice",
		"script",
		"podcast",
		"dialogue",
		"agent",
		"composer",
	],
});
