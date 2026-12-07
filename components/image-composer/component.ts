import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { imageComposer as imageComposerVariants } from "./variants";

const VARIANTS = ["framed", "plain"];

export const imageComposer = defineComponent({
	slug: "image-composer",
	name: "Image Composer",
	description:
		"The prompt box of an image agent: reference pictures tagged with what to take from each (style, subject, pose, palette), the prompt, shape, image count, model and generate.",
	category: "agents",
	status: "beta",
	added: "2026-12-07",
	variants: variantsOf(imageComposerVariants, ["variant"]),
	props: [
		{
			name: "references / onReferencesChange",
			type: "ImageReference[] / (references: ImageReference[]) => void",
			description:
				"`{ id, src, alt?, role, progress? }`. Role changes and removals come back through the callback; bindable in Svelte.",
			control: { kind: "none" },
		},
		{
			name: "onAddReferences",
			type: "(files: File[]) => void",
			description:
				"Images picked, dropped on Add or pasted into the prompt. Upload them and add references; leave it out to hide Add.",
			control: { kind: "none" },
		},
		{
			name: "roles",
			type: "{ value: string; label: string; hint: string }[]",
			description:
				"What a reference can steer. Defaults to style, subject, pose and palette.",
			control: { kind: "none" },
		},
		{
			name: "aspect / aspects",
			type: "string / { value: string; label: string; ratio: number }[]",
			description:
				"The chosen shape and the choices; each outline is drawn from its ratio. Pair with `onAspectChange`.",
			control: { kind: "none" },
		},
		{
			name: "count / counts",
			type: "number / number[]",
			description:
				"Pictures per run and the choices (1, 2, 4). Pair with `onCountChange`.",
			control: { kind: "none" },
		},
		{
			name: "onGenerate",
			type: "(prompt: string, request: { references; aspect; count; mentions }) => void",
			description:
				"The trimmed prompt with the whole request, including references named with `@`, ready for the agent.",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: '"idle" | "sending" | "thinking" | "streaming" | "error"',
			description:
				"As in Composer: while busy the references, shape and count lock and generate becomes stop.",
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
		reducedMotion: "References appear without scaling; uploads still show their bar.",
		behaviour: [
			"A new reference springs in from 90%; an upload blurs the picture until it lands.",
			"Add is a wide hint until the first reference, then a square tile at the end of the rail.",
		],
	},
	a11y: {
		keyboard: [
			{ keys: ["Enter"], action: "Generate; Shift+Enter adds a line" },
			{
				keys: ["Tab"],
				action: "Reach each reference's role, remove, then the prompt and controls",
			},
		],
		notes: [
			"The rail is a list; each role chip names the current role and opens a menu.",
			"Remove is always shown on touch screens, on hover or focus elsewhere.",
			"Shape and count chips name their value for assistive tech; the drawn icons are decorative.",
		],
	},
	guidance: {
		when: [
			"Image agents and generators where people steer with reference pictures, shape and batch size.",
		],
		whenNot: [
			{ text: "A text-only chat box.", use: "composer" },
			{ text: "Showing a picture being made.", use: "image-generation" },
		],
		responsive: ["The rail scrolls sideways with snap; remove stays visible on touch."],
		performance: ["No effects of its own; Composer owns the field and submit."],
		ai: [
			"Compose ImageComposerReferences (ImageComposerReference per item, then ImageComposerAddReference), ComposerContent, and a ComposerFooter with ImageComposerAspect, ImageComposerCount, a ComposerModelPicker and ComposerSubmit. Give ComposerContent `triggers={[imageReferenceTrigger(references)]}` so @ names a reference.",
		],
	},
	impl: {
		react: { entry: "ImageComposer" },
		svelte: { entry: "ImageComposer" },
	},
	keywords: [
		"image",
		"prompt",
		"generate",
		"reference",
		"style",
		"aspect ratio",
		"agent",
		"composer",
	],
});
