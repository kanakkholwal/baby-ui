import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { composer as composerVariants } from "./variants";

const VARIANTS = ["framed", "plain", "bare", "split"];
const SIZES = ["sm", "default", "lg"];
const STATUSES = ["auto", "idle", "sending", "thinking", "streaming", "error"];

export const composer = defineComponent({
	slug: "composer",
	name: "Composer",
	description:
		"Chat input card: an attachment strip, a growing field with @ and # mentions, and a footer of actions, mode, model and a status-aware send.",
	category: "agents",
	status: "stable",
	variants: variantsOf(composerVariants, ["variant", "size", "status"]),
	props: [
		{
			name: "value / defaultValue / onValueChange",
			type: "string / string / (value: string) => void",
			description:
				"Composer: the draft text. Controlled with onValueChange, uncontrolled from defaultValue; bindable in Svelte.",
			control: { kind: "none" },
		},
		{
			name: "mentions / defaultMentions / onMentionsChange",
			type: "Mention[] / Mention[] / (mentions: Mention[]) => void",
			description:
				"Composer: the mentions inside the draft, with offsets; bindable in Svelte.",
			control: { kind: "none" },
		},
		{
			name: "onSubmit",
			type: "(value: string, detail: { mentions: Mention[] }) => void",
			description:
				"Composer: called on Enter or send with the trimmed text and its mentions; the draft then clears.",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: '"idle" | "sending" | "thinking" | "streaming" | "error"',
			description:
				"Composer: where the reply is. Sending shows a spinner, thinking and streaming offer stop, error offers retry when onRetry is set.",
			default: "idle",
			control: { kind: "select", options: STATUSES },
		},
		{
			name: "onStop / onRetry",
			type: "() => void / () => void",
			description:
				"Composer: called by ComposerSubmit's stop (thinking, streaming) and retry (error) buttons.",
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"Composer: framed sits the parts in a card rim, plain is a white card on a faint hairline, bare floats on the overlay shadow, split frames only the field and leaves the footer under it.",
			default: "framed",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "size",
			type: SIZES.map((v) => `"${v}"`).join(" | "),
			description: "Composer: text size, and the plus and send button sizes.",
			default: "default",
			control: { kind: "none" },
		},
		{
			name: "disabled",
			type: "boolean",
			description: "Composer: turns every part off.",
			default: false,
			control: { kind: "none" },
		},
		{
			name: "onAttach",
			type: "(files: File[]) => void",
			description:
				"Composer: receives files pasted into the field, such as a copied screenshot. Leave it out and file pastes are ignored.",
			control: { kind: "none" },
		},
		{
			name: "clearOnSubmit",
			type: "boolean",
			description:
				"Empty the field after a send. Turn it off where people refine one prompt, as Image Composer does.",
			default: true,
			control: { kind: "none" },
		},
		{
			name: "pasteFormat",
			type: '"plain" | "markdown"',
			description:
				"Composer: plain pastes text only; markdown keeps bold, links, lists, headings and code from rich text.",
			default: "plain",
			control: { kind: "none" },
		},
		{
			name: "attachments / onRemoveAttachment",
			type: "ComposerAttachmentData[] / (id: string) => void",
			description:
				"ComposerHeader: `{ id, name, kind, src?, progress?, error? }` tiles. progress 0 to 100 draws the ring; leave it out once landed.",
			control: { kind: "none" },
		},
		{
			name: "onOpenAttachment / onOpen",
			type: "(attachment: ComposerAttachmentData) => void / () => void",
			description:
				"ComposerHeader / ComposerAttachment: makes tiles buttons, for your own preview or lightbox.",
			control: { kind: "none" },
		},
		{
			name: "onMentionClick / renderMentionCard",
			type: "(mention: Mention) => void / (mention: Mention) => ReactNode | Snippet<[Mention]>",
			description:
				"ComposerContent: a click on a mention token, and a preview on hover or caret (mentionCard snippet in Svelte). Both optional.",
			control: { kind: "none" },
		},
		{
			name: "kind",
			type: '"image" | "document" | "spreadsheet" | "presentation" | "code" | "video" | "file"',
			description:
				"ComposerAttachment: passed to Attachment; images show the thumbnail, the rest a tinted duotone badge. Defaults from the extension.",
			control: { kind: "none" },
		},
		{
			name: "people / channels",
			type: "MentionPerson[] / MentionChannel[]",
			description:
				"ComposerContent: offered after @ and #; leave one out to turn that trigger off.",
			control: { kind: "none" },
		},
		{
			name: "placeholder",
			type: "string",
			description: "ComposerContent: shown while the field is empty.",
			default: "Ask the agent to do something…",
			control: { kind: "none" },
		},
		{
			name: "minRows / maxRows",
			type: "number / number",
			description: "ComposerContent: starting lines, and lines before the field scrolls.",
			default: "1 / 8",
			control: { kind: "none" },
		},
		{
			name: "value / onValueChange",
			type: "string / (value: string) => void",
			description:
				"ComposerModelGroup: the chosen model. ComposerEffort: the chosen notch, 0 to levels - 1.",
			control: { kind: "none" },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description:
				"Composer: ComposerHeader, ComposerContent, then ComposerFooter with ComposerFooterStart (actions, mode, anything) and ComposerFooterEnd (model, voice, ComposerSubmit).",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"The header opens and shuts without easing, tiles appear without the scale-in, and the thinking arc stops turning.",
		behaviour: [
			"The header eases open with its first tile and shut after its last on grid rows, the strip fading with it.",
			"Tiles scale in from 0.9 as they arrive; the upload ring draws clockwise as progress climbs.",
			"The send icon swaps with a short rise whenever the status changes; thinking adds a turning arc around stop.",
			"Field height follows content with no easing: an eased grow lags the caret.",
		],
	},
	a11y: {
		keyboard: [
			{ keys: ["Enter"], action: "Sends, or picks the highlighted mention" },
			{ keys: ["Shift+Enter"], action: "Inserts a line break" },
			{ keys: ["ArrowUp", "ArrowDown"], action: "Moves through mention suggestions" },
			{
				keys: ["Escape"],
				action: "Closes mention suggestions, else stops a reply in flight",
			},
		],
		notes: [
			"The field is a combobox while suggestions are open; the list is announced through aria-activedescendant.",
			"A composing Enter (committing an IME conversion) never submits.",
			"The send button stays in place in every status; its label names what it does now: send, sending, stop or retry.",
			"Each uploading tile carries a progressbar with the file name; remove buttons name their file.",
		],
	},
	impl: {
		react: {
			entry: "Composer",
		},
		svelte: {
			entry: "Composer",
		},
	},
	keywords: ["composer", "prompt", "chat", "input", "mention", "attachment"],
});
