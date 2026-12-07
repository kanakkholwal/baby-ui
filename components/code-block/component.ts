import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { codeBlock as codeBlockVariants } from "./variants";

const VARIANTS = ["default", "destructive"];
const SIZES = ["default", "sm"];

export const codeBlock = defineComponent({
	slug: "code-block",
	name: "Code Block",
	description:
		"Code, terminal output, logs and diffs: a header with a title and actions, line numbers, wrapping, diff and highlighted lines, and any highlighter's output.",
	category: "base",
	status: "stable",
	demo: { mode: "auto", frame: "md" },
	variants: variantsOf(codeBlockVariants, ["variant", "size"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((value) => `"${value}"`).join(" | "),
			description: "`destructive` tints the block for errors and failed output.",
			default: "default",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "size",
			type: SIZES.map((value) => `"${value}"`).join(" | "),
			description:
				"`sm` tightens padding and type, for tool output in a Trace or chat turn.",
			default: "default",
			control: { kind: "select", options: SIZES },
		},
		{
			name: "CodeBlockContent wrap / lineNumbers / startLine",
			type: "boolean / boolean / number",
			description:
				"Wrap long lines, number them (a plain string is split for you) and pick the first number.",
			control: { kind: "none" },
		},
		{
			name: "CodeBlockContent html",
			type: "string",
			description:
				"Markup from any highlighter (Shiki, highlight.js, Prism). Its `.line` spans get numbered; nothing is bundled.",
			control: { kind: "none" },
		},
		{
			name: "CodeBlockLine variant",
			type: '"default" | "added" | "removed" | "highlighted"',
			description:
				"Diff signs and tints, or a called-out line. Svelte lines take `code` as text or tokens.",
			control: { kind: "none" },
		},
		{
			name: "CodeBlockCopyButton value",
			type: "string",
			description: "What the copy button puts on the clipboard.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "Floating actions appear without the fade.",
		behaviour: [
			"Actions placed directly in the block float over the code and fade in on hover or focus; they stay visible on touch.",
		],
	},
	a11y: {
		keyboard: [{ keys: ["Tab"], action: "Focus the code to scroll it by keyboard" }],
		notes: [
			"The content is a focusable scroll region with a visible ring.",
			"Line numbers and diff signs are CSS counters and pseudo-elements, so copying a selection gives code only.",
			"Plain text renders as text nodes; `html` is the caller's own highlighter output.",
		],
	},
	guidance: {
		when: ["Code samples, terminal output, logs, diffs and tool results."],
		whenNot: [{ text: "A single command to copy.", use: "copy-button" }],
		responsive: ["Long lines scroll sideways unless `wrap` is set."],
		performance: [
			"No highlighter ships with it; a string renders as one text node, so streaming stays cheap.",
		],
		ai: [
			"Compose CodeBlock > CodeBlockHeader (CodeBlockTitle, CodeBlockActions > CodeBlockCopyButton value) > CodeBlockContent. Pass a string (Svelte: `code`), CodeBlockLine rows for diffs, or `html` from a highlighter.",
		],
	},
	licenseOrigin: {
		source: "shadcn-ui",
		url: "https://github.com/shadcn-ui/ui",
		license: "MIT",
		copyright: "Copyright (c) 2023 shadcn",
	},
	impl: {
		react: { entry: "CodeBlock" },
		svelte: { entry: "CodeBlock" },
	},
	keywords: ["code", "block", "terminal", "diff", "log", "syntax"],
});
