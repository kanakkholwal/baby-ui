import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { fileUpload as fileUploadVariants } from "./variants";

export const fileUpload = defineComponent({
	slug: "file-upload",
	name: "File Upload",
	description:
		"Drop, paste or browse files into a checked list with per-file progress, retry and remove. You run the upload; it renders the state.",
	category: "base",
	status: "beta",
	variants: variantsOf(fileUploadVariants, ["variant", "size"]),
	props: [
		{
			name: "files",
			type: '{ id: string; file: File; progress: number; status: "queued" | "uploading" | "done" | "error"; error?: string }[]',
			description:
				"FileUpload: files you are tracking. You upload them and update progress and status; render each with FileUploadItem.",
			required: true,
			control: { kind: "none" },
		},
		{
			name: "onFilesAdded",
			type: "(files: File[]) => void",
			description:
				"FileUpload: accepted files from a drop or the picker, already checked against the limits.",
			required: true,
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: '"default" | "inline"',
			description:
				"FileUpload: `default` frames the drop zone, a file count and flat rows in one card, and folds the zone at `compactAt`; `inline` is a slim dashed bar over separate rows, for forms.",
			default: "default",
			control: { kind: "select", options: ["default", "inline"] },
		},
		{
			name: "size",
			type: '"sm" | "default" | "lg"',
			description:
				"FileUpload: scales the zone, its Browse button, each row, thumbnail, actions and bar together.",
			default: "default",
			control: { kind: "select", options: ["sm", "default", "lg"] },
		},
		{
			name: "rejections",
			type: '{ file: File; reason: "type" | "size" | "count" }[]',
			description:
				"FileUpload: controlled refusals shown by FileUploadError; pair with `onRejectionsChange`, pass `[]` to clear.",
			control: { kind: "none" },
		},
		{
			name: "disabled",
			type: "boolean",
			description: "FileUpload: disable dropping and browsing.",
			default: false,
			control: { kind: "boolean" },
		},
		{
			name: "accept",
			type: "string",
			description: "FileUpload: same syntax as the input attribute, e.g. `image/*,.pdf`.",
			control: { kind: "none" },
		},
		{
			name: "maxSize",
			type: "number",
			description:
				"FileUpload: largest file in bytes. Larger files are turned away and listed by FileUploadError.",
			control: { kind: "none" },
		},
		{
			name: "maxFiles",
			type: "number",
			description: "FileUpload: most files the list may hold.",
			control: { kind: "none" },
		},
		{
			name: "compactAt",
			type: "number",
			description:
				"FileUpload: once the list holds this many files, the drop zone folds to a slim bar; a drag brings it back.",
			control: { kind: "none" },
		},
		{
			name: "onRemove",
			type: "() => void",
			description:
				"FileUploadItem: shows a remove button; the row folds shut before it runs.",
			control: { kind: "none" },
		},
		{
			name: "onClear",
			type: "() => void",
			description:
				"FileUploadListHeader: shows Clear all beside the file count; empty your files in it.",
			control: { kind: "none" },
		},
		{
			name: "onRetry",
			type: "() => void",
			description: "FileUploadItem: shows a retry button on a failed file.",
			control: { kind: "none" },
		},
	],
	a11y: {
		keyboard: [
			{ keys: ["Enter", "Space"], action: "On the drop zone, opens the file picker" },
			{
				keys: ["Ctrl", "V"],
				action: "On the focused drop zone, adds files from the clipboard",
			},
			{ keys: ["Tab"], action: "Reaches each row's retry and remove" },
		],
		notes: [
			"The drop zone is a real button, so it takes focus and opens the picker from the keyboard.",
			"Turned-away files are listed in a FieldError alert, one reason per file.",
			"Each row has a labelled progressbar; a polite summary announces how many have uploaded.",
			"A failed row says so in text and swaps its icon for a warning, never by border colour alone.",
			"Retry and remove name their file, so a long list is not identical buttons; the hidden bar row is inert.",
		],
	},
	motion: {
		springs: [],
		reducedMotion:
			"Rows appear and leave without folding, bars jump to each value, the zone neither sags nor lands, and a refused drop does not shake; the lit spot still shows.",
		behaviour: [
			"Hover tints the zone 3%; drag-over firms its edge, sags it to 0.985, lifts its icon 2px and lights a primary spot that follows the pointer.",
			"An accepted drop dips the zone to 0.97 and bounces it to 1.008 over 460ms while a ring runs out from where it landed over 640ms.",
			"A refused drop shakes the zone for 240ms beside its error.",
			"New rows open from 0fr and rise from 8px below over 200ms; a removed row lifts 6px and folds shut over 150ms before onRemove runs.",
			"The Progress bar fills on its snappy spring and stays, in the success tone, once the upload is done; a changed status icon rises in from 4px below over 150ms.",
			"At compactAt the zone glides its height down to the slim bar over 200ms; a drag opens it again. The inline variant stays slim.",
		],
	},
	guidance: {
		when: [
			"Any form or panel that takes files, from one avatar to a batch of documents.",
		],
		whenNot: [
			{
				text: "A file chip inside a chat composer or a sent message.",
				use: "attachment",
			},
		],
		ai: [
			"Compose FileUpload > FileUploadDropzone, FileUploadError, FileUploadListHeader, FileUploadList > FileUploadItem per file.",
			"Keep upload state in your files array; flip status queued > uploading > done or error as your request runs.",
		],
	},
	impl: {
		react: {
			entry: "FileUpload",
		},
		svelte: {
			entry: "FileUpload",
		},
	},
	keywords: ["file upload", "dropzone", "drag and drop", "upload", "progress"],
});
