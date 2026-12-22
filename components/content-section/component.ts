import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { contentSection as contentSectionVariants } from "./variants";

const VARIANTS = ["split", "stacked"];

export const contentSection = defineComponent({
	slug: "content-section",
	name: "Content Section",
	description:
		"An editorial section that moves at reading pace: the image settles into its frame and the key line gets highlighted as you scroll to it, with stats and a pull quote as evidence.",
	category: "blocks",
	status: "experimental",
	variants: variantsOf(contentSectionVariants, ["variant"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"ContentSection: media beside the prose from 48rem, or a centred reading column over full-width media.",
			default: "split",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description:
				"ContentSection: ContentSectionTitle, ContentSectionMedia, then ContentSectionBody (paragraphs with one ContentSectionHighlight, optional ContentSectionStats of ContentSectionStat value and label, optional ContentSectionQuote of text and author).",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"The image and the highlight show in their final state; stat figures appear without counting.",
		behaviour: [
			"Scroll-driven, no JS: the image settles from a clipped 8% inset at 0.97 scale into its rim over the first 40% of its pass through the viewport.",
			"The highlight band sweeps left to right under its line as the line crosses the middle of the viewport, so the eye lands there as the reader does.",
			"Stat figures count up once when they scroll into view (compose Rolling Digits).",
			"Browsers without scroll timelines show the final frame.",
		],
	},
	a11y: {
		keyboard: [],
		notes: [
			"A section labelled by its h2; the quote is a figure with a figcaption.",
			"Give the image real alt text; it carries part of the story.",
		],
	},
	guidance: {
		when: ["Telling a product story between feature grids, or an about page."],
		whenNot: [
			{ text: "A list of features with icons.", use: "feature-section" },
			{ text: "Many customer quotes.", use: "testimonial-section" },
		],
		responsive: ["Split stacks the media over the prose below 48rem."],
		performance: [
			"Static markup; motion runs on the compositor from scroll timelines, with no scroll listeners.",
		],
		ai: [
			"Two short paragraphs; highlight one phrase with ContentSectionHighlight, not a sentence.",
			"Two or three stats, each a real figure with a short label.",
			"At most one pull quote, from a real customer.",
		],
	},
	licenseOrigin: {
		source: "cnblocks",
		url: "https://sv-blocks.vercel.app",
		license: "MIT",
		copyright: "Copyright (c) 2026 Sikandar Bhide",
	},
	impl: {
		react: { entry: "ContentSection" },
		svelte: { entry: "ContentSection" },
	},
	keywords: ["content", "editorial", "story", "about", "quote", "section"],
});
