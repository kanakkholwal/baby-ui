import type { AttachmentKind, ComposerAttachmentData } from "@baby-ui/react";
import { PRODUCT_SHOTS } from "./media";

export const COMPOSER_PATHS = {
	clip: "M21 12.5 12.7 20.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8",
	image: "M4 5h16v14H4zM4 15l4-4 5 5M14 13l2-2 4 4M15 9h.01",
	goal: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 12h.01M12 3v3M12 18v3M3 12h3M18 12h3",
	plan: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
	gauge: "M12 14l4-4M3.5 14a9 9 0 1 1 17 0",
	manual:
		"M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9c0 5-6 5-12 6",
	route: "M7 5v10a3 3 0 0 0 3 3h7M17 5v14M4 8l3-3 3 3M14 16l3 3 3-3",
	shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6ZM9 12l2 2 4-4",
	file: "M6 3h8l5 5v13H6zM14 3v5h5",
	sheet: "M4 4h16v16H4zM4 10h16M10 4v16",
	slides: "M3 5h18v11H3zM8 21h8M12 16v5",
	code: "m8 8-4 4 4 4M16 8l4 4-4 4",
	mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3",
};

export const COMPOSER_PLUGINS = [
	{
		name: "Documents",
		hint: "Create and edit documents",
		icon: COMPOSER_PATHS.file,
		tone: "bg-muted-foreground",
	},
	{
		name: "Spreadsheets",
		hint: "Generate spreadsheets",
		icon: COMPOSER_PATHS.sheet,
		tone: "bg-chart-1",
	},
	{
		name: "Presentations",
		hint: "Create marketing assets",
		icon: COMPOSER_PATHS.slides,
		tone: "bg-chart-5",
	},
	{
		name: "Code blocks",
		hint: "Write and edit existing code",
		icon: COMPOSER_PATHS.code,
		tone: "bg-chart-3",
	},
];

export const COMPOSER_PERMISSIONS = [
	{ name: "Auto", hint: "Agent decides by itself", icon: COMPOSER_PATHS.gauge },
	{
		name: "Manual",
		hint: "Always ask before making a change",
		icon: COMPOSER_PATHS.manual,
	},
	{
		name: "Plan mode",
		hint: "Create a plan before proceeding",
		icon: COMPOSER_PATHS.route,
	},
	{
		name: "Bypass all",
		hint: "Agent handles permission decisions",
		icon: COMPOSER_PATHS.shield,
	},
];

export const COMPOSER_MODELS = [
	{ value: "fable-5", name: "Fable 5" },
	{ value: "sonnet-5", name: "Sonnet 5" },
	{ value: "gpt-5-6-mini", name: "GPT-5.6 Mini" },
];

export const COMPOSER_EFFORTS = ["Minimal", "Low", "Medium", "High", "Extra high", "Max"];

export const COMPOSER_ATTACHMENTS: ComposerAttachmentData[] = [
	{ id: "a1", name: "q3-payroll.xlsx", kind: "spreadsheet" },
	{ id: "a2", name: "launch-review.key", kind: "presentation", progress: 0 },
];

/** The demo's `/` trigger: slash commands next to the `@` and `#` shorthands. */
export const COMPOSER_COMMANDS = [
	{
		char: "/",
		kind: "command",
		label: "Commands",
		items: [
			{ id: "summarize", label: "summarize", detail: "Summarise the thread so far" },
			{ id: "plan", label: "plan", detail: "Draft a step-by-step plan" },
			{ id: "review", label: "review", detail: "Review the attached files" },
			{ id: "translate", label: "translate", detail: "Translate the draft" },
		],
	},
];

export const COMPOSER_SUGGESTIONS = [
	"Summarise the Q3 payroll changes",
	"Draft launch notes for the team",
	"Find blockers in the review deck",
];

/** Which tile a pasted file gets, from its type and extension. */
export function kindOf(file: File): AttachmentKind {
	if (file.type.startsWith("image/")) return "image";
	if (file.type.startsWith("video/")) return "video";
	const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
	if (["xls", "xlsx", "csv", "numbers"].includes(ext)) return "spreadsheet";
	if (["ppt", "pptx", "key"].includes(ext)) return "presentation";
	if (["ts", "tsx", "js", "jsx", "py", "rs", "go", "json", "css", "html"].includes(ext))
		return "code";
	if (["doc", "docx", "pdf", "md", "txt", "pages"].includes(ext)) return "document";
	return "file";
}

/** Files the demo's "Files and folders" row adds in turn, each uploading on a scripted ring. */
export const COMPOSER_PICKS: {
	name: string;
	kind: AttachmentKind;
	src?: string;
}[] = [
	{ name: "handbook.docx", kind: "document" },
	{ name: "types.tsx", kind: "code" },
	{ name: "payments.png", kind: "image", src: PRODUCT_SHOTS.payments.light },
	{ name: "birthday.mp4", kind: "video" },
];
