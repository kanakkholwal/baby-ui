import type {
	ComparisonColumn,
	ComparisonSection,
} from "../../../../components/comparison-table/compare";

/** Sample devices for the comparison table demo: specs as text, checks and partials, no prices. */
export const DEVICE_COLUMNS: ComparisonColumn[] = [
	{
		id: "air",
		name: "Nimbus 13",
		caption: "Light enough to forget",
		action: { label: "Choose 13" },
	},
	{
		id: "pro",
		name: "Nimbus 14",
		caption: "The all-day workhorse",
		highlight: true,
		action: { label: "Choose 14" },
	},
	{
		id: "max",
		name: "Nimbus 16",
		caption: "A desk in a bag",
		action: { label: "Choose 16" },
	},
];

export const DEVICE_SECTIONS: ComparisonSection[] = [
	{
		id: "display",
		title: "Display",
		rows: [
			{
				id: "size",
				feature: "Screen",
				values: { air: "13.6 in", pro: "14.2 in", max: "16.2 in" },
			},
			{
				id: "refresh",
				feature: "Refresh rate",
				hint: "Smoother scrolling and drawing",
				values: { air: "60 Hz", pro: "120 Hz", max: "120 Hz" },
			},
			{
				id: "matte",
				feature: "Matte option",
				values: { air: false, pro: true, max: true },
			},
		],
	},
	{
		id: "power",
		title: "Performance and battery",
		rows: [
			{
				id: "memory",
				feature: "Memory",
				values: { air: "16 GB", pro: "24 GB", max: "48 GB" },
			},
			{
				id: "battery",
				feature: "Battery",
				hint: "Video playback",
				values: { air: "18 h", pro: "22 h", max: "21 h" },
			},
			{
				id: "fan",
				feature: "Silent, fanless",
				values: { air: true, pro: false, max: false },
			},
		],
	},
	{
		id: "ports",
		title: "Ports",
		rows: [
			{
				id: "usb",
				feature: "USB-C with charging",
				values: { air: true, pro: true, max: true },
			},
			{
				id: "hdmi",
				feature: "HDMI",
				values: { air: false, pro: true, max: true },
			},
			{
				id: "card",
				feature: "SD card slot",
				values: {
					air: false,
					pro: { value: "partial", note: "microSD" },
					max: true,
				},
			},
		],
	},
];

export const PRODUCT_COLUMNS: ComparisonColumn[] = [
	{
		id: "relay",
		name: "Relay",
		caption: "One workspace",
		highlight: true,
		action: { label: "Start free", href: "#start" },
	},
	{ id: "suite", name: "Legacy suite", caption: "Docs, chat and tasks in one licence" },
	{ id: "sheets", name: "Spreadsheets", caption: "Built by hand, kept by one person" },
	{ id: "point", name: "Point tools", caption: "Three apps, stitched together" },
];

export const PRODUCT_SECTIONS: ComparisonSection[] = [
	{
		id: "planning",
		title: "Planning",
		rows: [
			{
				id: "projects",
				feature: "Projects",
				values: {
					relay: "Unlimited",
					suite: "Up to 50",
					sheets: "Unlimited",
					point: "Up to 10",
				},
			},
			{
				id: "roadmaps",
				feature: "Timelines and roadmaps",
				values: {
					relay: true,
					suite: true,
					sheets: false,
					point: { value: "partial", note: "Timeline only" },
				},
			},
			{
				id: "dependencies",
				feature: "Dependencies",
				hint: "Blocked work moves when its blocker does",
				values: { relay: true, suite: true, sheets: false, point: false },
			},
		],
	},
	{
		id: "security",
		title: "Security",
		rows: [
			{
				id: "sso",
				feature: "Single sign-on",
				values: { relay: true, suite: true, sheets: false, point: "partial" },
			},
			{
				id: "audit",
				feature: "Audit log",
				values: { relay: true, suite: true, sheets: false, point: false },
			},
			{
				id: "export",
				feature: "Data export",
				values: { relay: true, suite: true, sheets: true, point: true },
			},
		],
	},
];
