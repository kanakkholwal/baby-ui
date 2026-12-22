import { PRODUCT_SHOTS } from "./media";

export const CONTENT_SECTION = {
	title: "One place for the numbers your team argues about",
	lead: "Revenue, usage and support load sit side by side, so a planning meeting starts from the same chart.",
	highlight: "Every figure links back to the rows behind it",
	body: "Dashboards update as data lands, keep a history of every change and export to the tools finance already uses.",
	quote: {
		text: "We stopped exporting spreadsheets before every review. The dashboard is the review now.",
		author: "Lena Novak, Engineering manager at Quill",
	},
	stats: [
		{ value: 4, suffix: "h", label: "saved per review, on average" },
		{ value: 92, suffix: "%", label: "of teams retire their export scripts" },
		{ value: 18, suffix: "", label: "sources connected out of the box" },
	],
	image: PRODUCT_SHOTS.charts,
};
