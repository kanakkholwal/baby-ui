import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { toolChips as toolChipsVariants } from "./variants";

const VARIANTS = ["framed", "plain"];
const SIZES = ["sm", "default", "lg"];

export const toolChips = defineComponent({
	slug: "tool-chips",
	name: "Tool Chips",
	description:
		"An agent run as compact rows: each tool call shows its status, label and target, expands to what it did, and ends in file chips that preview their diff.",
	category: "agents",
	status: "stable",
	variants: variantsOf(toolChipsVariants, ["variant", "size"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"ToolChips: `framed` holds the steps in a card rim with the header and diffs on the rim; `plain` sits in the thread.",
			default: "framed",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "size",
			type: SIZES.map((v) => `"${v}"`).join(" | "),
			description: "ToolChips: the run's max width, 16, 20 or 24rem.",
			default: "default",
			control: { kind: "select", options: SIZES },
		},
		{
			name: "open",
			type: "boolean",
			description: "ToolChips: whether the run is expanded. Bindable in Svelte.",
			default: true,
			control: { kind: "none" },
		},
		{
			name: "value",
			type: "string[]",
			description:
				"ToolChips: the expanded steps' values; several can be open at once. Bindable in Svelte.",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: '"running" | "done" | "error"',
			description:
				"ToolChipsStep and ToolChipsHeader: a spinner and shimmering label while running, a drawn check when done, a cross on error.",
			default: "done",
			control: { kind: "none" },
		},
		{
			name: "lines",
			type: "ToolDiffLine[]",
			description:
				"ToolChipsDiff: the hunk previewed on hover or focus; without it the chip is static.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"Rows and chips appear without the fade-up, checks show already drawn, labels stop shimmering, and the folds change in place.",
		behaviour: [
			"Steps and diff chips fade up 8px, 30ms apart by `index`, so a step streamed in later arrives the same way.",
			"A running step spins and its label shimmers; when it lands, the check draws over 250ms.",
			"The run and each step fold on grid rows: 250ms open, 150ms closed.",
			"A step's chevron fades in on hover or focus and turns a quarter when open; rows squish on press.",
			"A diff chip's preview is the shared hover card, opening from the chip on hover or focus.",
		],
	},
	a11y: {
		keyboard: [
			{ keys: ["Tab"], action: "Reaches the run header, the steps and each diff chip" },
			{ keys: ["Arrow Up", "Arrow Down"], action: "Moves between steps" },
			{ keys: ["Enter", "Space"], action: "Folds the run or a step" },
		],
		notes: [
			"The header and steps are disclosure buttons with aria-expanded, from the collapsible and accordion primitives; folded content is inert.",
			"Status marks carry text (Running, Done, Failed); added and removed counts are signed, not colour alone.",
		],
	},
	guidance: {
		when: [
			"Showing what an agent did in a chat turn: tool calls, then the files it changed.",
		],
		whenNot: [{ text: "One tool call with its full input and output.", use: "tool" }],
		responsive: [
			"The run caps at 16, 20 or 24rem; chips truncate their target and diff chips wrap.",
		],
		performance: ["No JS animation: CSS fade-ups and grid-row folds."],
		ai: [
			"Label each step with a past-tense verb (Read, Edited, Ran) and put the target in the chip.",
			"Set `status` from the run's events; keep `value` stable per call so open steps stay open as the run grows.",
		],
	},
	licenseOrigin: {
		source: "beUI",
		url: "https://beui.dev",
		license: "MIT",
		copyright: "Copyright (c) 2026 beUI",
	},
	impl: {
		react: {
			entry: "ToolChips",
		},
		svelte: {
			entry: "ToolChips",
		},
	},
	keywords: ["tool", "diff", "agent", "run", "steps", "status"],
});
