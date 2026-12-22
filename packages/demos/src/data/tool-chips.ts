import type { ToolDiffLine } from "../../../../components/tool-chips/variants";

/** A sample agent run for the tool-chips demos; real apps pass their own steps. */
export const TOOL_RUN = {
	steps: [
		{
			value: "plan",
			label: "Thought",
			chip: "Ordering the weekend deploys",
			lines: [
				{
					text: "Weekend demand carries the launch flow, so it goes first.",
					tone: "ctx",
				},
				{ text: "Batch capacity leaves two evening deploy windows.", tone: "ctx" },
			],
		},
		{
			value: "write",
			label: "Edited",
			chip: "Schedule.tsx",
			mono: true,
			lines: [
				{ text: "+ const windows = slots.filter((s) => s.ready)", tone: "add" },
				{ text: '+ return schedule(windows, { hero: "launch" })', tone: "add" },
			],
		},
		{
			value: "verify",
			label: "Ran",
			chip: "pnpm build && pnpm test",
			mono: true,
			lines: [
				{ text: "built in 1.2s", tone: "ctx" },
				{ text: "34 checks passed", tone: "add" },
			],
		},
	],
	diffs: [
		{
			file: "styles.css",
			added: 2,
			removed: 1,
			lines: [
				{ text: ".card {", tone: "ctx" },
				{ text: "  gap: 14px;", tone: "del" },
				{ text: "  gap: 12px;", tone: "add" },
				{ text: "  container-type: inline-size;", tone: "add" },
				{ text: "}", tone: "ctx" },
			],
		},
		{
			file: "Schedule.tsx",
			added: 74,
			removed: 41,
			lines: [
				{ text: "const slots = openSlots(week);", tone: "ctx" },
				{ text: "const windows = slots;", tone: "del" },
				{ text: "const windows = slots.filter(", tone: "add" },
				{ text: "  (s) => s.ready,", tone: "add" },
				{ text: ");", tone: "add" },
			],
		},
	],
	hiddenFiles: 2,
	running: "Running 3 tools",
	done: "Ran 3 tools",
	more: (count: number) => `+${count} more`,
	replay: "Replay run",
} satisfies {
	steps: {
		value: string;
		label: string;
		chip: string;
		mono?: boolean;
		lines: ToolDiffLine[];
	}[];
	diffs: { file: string; added: number; removed: number; lines: ToolDiffLine[] }[];
	[key: string]: unknown;
};
