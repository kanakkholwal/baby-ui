import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { trace as traceVariants } from "./variants";

const VARIANTS = ["plain", "framed"];

export const trace = defineComponent({
	slug: "trace",
	name: "Trace",
	description:
		"The steps an agent takes, one line each: tool calls, searches, edits and sources, with a status and detail that opens in place.",
	category: "agents",
	status: "experimental",
	added: "2026-12-08",
	variants: variantsOf(traceVariants, ["variant"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((value) => `"${value}"`).join(" | "),
			description: "`plain` sits in a chat turn; `framed` sets the steps on a card.",
			default: "plain",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "TraceLine status",
			type: '"running" | "error" | "pending"',
			description:
				"`running` shimmers the title, `error` turns the line red, `pending` dims it. Leave out for a finished step.",
			control: { kind: "none" },
		},
		{
			name: "TraceCollapsible open / onOpenChange",
			type: "boolean / (open: boolean) => void",
			description: "Controls the detail; bindable in Svelte. Uncontrolled by default.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"The running shimmer stops and the detail opens without the height animation.",
		behaviour: [
			"A running step's title shimmers until it finishes.",
			"Detail opens by growing its height, and the chevron after the line turns a quarter.",
		],
	},
	a11y: {
		keyboard: [{ keys: ["Enter", "Space"], action: "Open or close a step's detail" }],
		notes: [
			"Icons are decorative; the title carries the step.",
			"A line wrapped in a link or button takes that element's focus ring.",
			"Status is shown by colour and motion and should also be named in the title or description.",
		],
	},
	guidance: {
		when: [
			"Showing the steps an agent takes: tool calls, searches, file edits, subagents and sources.",
		],
		whenNot: [
			{ text: "The agent's reply itself.", use: "message" },
			{ text: "Streaming thoughts as prose.", use: "reasoning" },
		],
		responsive: ["Lines truncate their title; descriptions stay on one line."],
		performance: [
			"No effects of its own; collapsed detail stays mounted so it can animate.",
		],
		ai: [
			"Compose Trace with TraceLine rows (TraceIcon, TraceTitle, TraceDescription). For detail, wrap a line in TraceCollapsible > TraceCollapsibleTrigger and put the body in TraceCollapsibleContent (a small CodeBlock suits tool output). Set `status` on the running, failed or queued line.",
		],
	},
	licenseOrigin: {
		source: "shadcn-ui",
		url: "https://github.com/shadcn-ui/ui",
		license: "MIT",
		copyright: "Copyright (c) 2023 shadcn",
	},
	impl: {
		react: { entry: "Trace" },
		svelte: { entry: "Trace" },
	},
	keywords: ["trace", "agent", "steps", "tool call", "timeline", "reasoning"],
});
