import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { ctaSection as ctaSectionVariants } from "./variants";

const VARIANTS = ["centered", "split", "banner"];

export const ctaSection = defineComponent({
	slug: "cta-section",
	name: "CTA Section",
	description:
		"A call to action as a centred closing section, a split layout beside a visual, or a one-line banner that folds away when dismissed.",
	category: "blocks",
	status: "stable",
	variants: variantsOf(ctaSectionVariants, ["variant"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"CtaSection: a closing section, copy beside CtaSectionVisual, or a single-line banner.",
			default: "centered",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "open",
			type: "boolean",
			description:
				"CtaSection, banner: shown or folded away. Controlled with onOpenChange; bindable in Svelte.",
			control: { kind: "none" },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description:
				"CtaSection: CtaSectionContent (CtaSectionTitle, CtaSectionDescription, CtaSectionPoints, CtaSectionActions or CtaSectionForm, CtaSectionNote), then CtaSectionVisual in split; the banner puts CtaSectionActions with CtaSectionDismiss beside the content.",
			control: { kind: "none" },
		},
		{
			name: "capture",
			type: "boolean",
			description:
				"Demo only: CtaSectionForm, an email field and submit button in place of the actions.",
			default: "false",
			control: { kind: "boolean" },
		},
		{
			name: "href",
			type: "string",
			description:
				'CtaSectionAction: renders a link; otherwise a button with onClick. `variant="outline"` makes it the secondary action.',
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"Points show at once with their checks drawn, the banner disappears without folding, and arrows stay still.",
		behaviour: [
			"The closing argument plays once, when 35% of the section scrolls into view: points rise 4px and fade in 70ms apart, each check drawing 120ms after its line.",
			"420ms in, as the points settle, the primary arrow leans 4px forward and back, handing the argument to the action.",
			"Server markup carries no hidden state, so the copy is readable before and without JS.",
			"A dismissed banner folds its row closed on grid rows, so content below rises into place.",
			"The primary arrow leans forward on hover.",
		],
	},
	a11y: {
		keyboard: [],
		notes: [
			"A section labelled by its heading.",
			"A folded banner is inert, so focus never lands in it.",
			"Faces are decorative and hidden from screen readers.",
		],
	},
	guidance: {
		when: ["The end of a landing page, beside a product shot, or a timely announcement."],
		whenNot: [
			{ text: "A site-wide notice that cycles messages.", use: "announcement-bar" },
		],
		responsive: [
			"Actions stack full width in a container under 36rem; split stacks under 48rem.",
		],
		performance: ["No effects or observers; the banner fold is CSS."],
		ai: [
			"One primary CtaSectionAction, at most one outline secondary.",
			"Keep the title under eight words.",
		],
	},
	licenseOrigin: {
		source: "arc",
		url: "https://uiarc.dev",
		license: "MIT",
		copyright: "Copyright (c) 2026 Elia Kuratli",
	},
	impl: {
		react: {
			entry: "CtaSection",
		},
		svelte: {
			entry: "CtaSection",
		},
	},
	keywords: ["cta", "call to action", "banner", "marketing", "landing", "section"],
});
