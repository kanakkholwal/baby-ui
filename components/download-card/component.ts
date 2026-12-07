import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { downloadCard as downloadCardVariants } from "./variants";

const VARIANTS = ["framed", "card", "plain"];
const STATUSES = ["queued", "running", "paused", "done", "failed"];

export const downloadCard = defineComponent({
	slug: "download-card",
	name: "Download Card",
	description:
		"Any long job as a card: downloads, uploads, model pulls, updates, exports and syncs, as a step pipeline over a live bar with amounts, speed, time left and pause, cancel and retry.",
	category: "advanced",
	status: "beta",
	variants: variantsOf(downloadCardVariants, ["variant", "status"]),
	props: [
		{
			name: "steps",
			type: '{ id: string; label: string; unit?: "bytes" | "count" | "percent"; noun?: string }[]',
			description:
				'The job\'s steps in order. Each step counts in its own unit: bytes (sizes, speed), count ("12 of 40 pages") or percent. One step, the default bytes Download, hides the track.',
			control: { kind: "none" },
		},
		{
			name: "step",
			type: "string",
			description: "Id of the live step; earlier steps tick, later ones wait.",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: STATUSES.map((value) => `"${value}"`).join(" | "),
			description:
				"`done` ticks every step and fills the bar green; `failed` turns the live step, figure and bar red and shows `error`.",
			default: "running",
			control: { kind: "none" },
		},
		{
			name: "value",
			type: "number",
			description:
				"Progress of the live step in its unit. Leave it out for an indeterminate bar.",
			control: { kind: "none" },
		},
		{
			name: "max",
			type: "number",
			description: "Total of the live step; a percent step defaults to 100.",
			control: { kind: "none" },
		},
		{
			name: "rate",
			type: "number",
			description: "Units per second; drives speed and time left.",
			control: { kind: "none" },
		},
		{
			name: "error",
			type: "string",
			description: "Replaces the stats while `status` is `failed`.",
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: VARIANTS.map((value) => `"${value}"`).join(" | "),
			description:
				"`framed` insets the job in a rim with the footer on it; `card` is one surface; `plain` has none, for lists inside another card.",
			default: "framed",
			control: { kind: "select", options: VARIANTS },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"The live step stops pulsing; step lines and the media ring fill without sliding; the bar still fills.",
		behaviour: [
			"The media ring and the bar both follow the live step; a new step starts them empty rather than running backwards.",
			"The live step's dot pulses while running; reaching a step slides the line into it full.",
			"The media glyph pops in when the status changes.",
		],
	},
	a11y: {
		notes: [
			"A polite status announces step and status changes only, never each tick.",
			'The step track is an ordered list; the live step carries `aria-current="step"`.',
			"The bar takes `label` as its accessible name; the large figure is hidden from assistive tech.",
			"Pause, Cancel and Retry render only in states where they apply and only with a handler.",
		],
	},
	guidance: {
		when: [
			"Downloads and uploads, model pulls, app updates, exports, backups, syncs and renders: anything with steps people wait through.",
		],
		whenNot: [
			{ text: "A progress bar with no amounts, speed or steps.", use: "progress" },
		],
		responsive: [
			"Titles and stats truncate. In narrow cards only the live step keeps its name; ticks and dots still show the whole pipeline.",
		],
		performance: [
			"Pure render of its props; throttle updates upstream to about 10 per second.",
		],
		ai: [
			"Drive `step`, `status`, `value` and `rate` from the real job; give each step its unit. Render the finishing action (Open, Load, Restart) yourself from `status`.",
		],
	},
	impl: {
		react: { entry: "DownloadCard" },
		svelte: { entry: "DownloadCard" },
	},
	keywords: [
		"download",
		"upload",
		"progress",
		"speed",
		"eta",
		"update",
		"install",
		"export",
		"sync",
		"model",
		"pipeline",
	],
});
