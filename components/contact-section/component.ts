import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { contactSection as contactSectionVariants } from "./variants";

const VARIANTS = ["split", "stacked"];

export const contactSection = defineComponent({
	slug: "contact-section",
	name: "Contact Section",
	description:
		"A contact page section whose channel cards route the form: pick sales, support or press and the form re-addresses itself, then folds into a thank-you note.",
	category: "blocks",
	status: "experimental",
	variants: variantsOf(contactSectionVariants, ["variant"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"ContactSection: copy and channels beside the form from 56rem, or centred with ruled channel cells over a narrower form.",
			default: "split",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "value",
			type: "string | null",
			description:
				"ContactSection: the chosen channel's `value`. Setting it, `defaultValue` or `onValueChange` turns the channels into a radio group that routes the form. Bindable.",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: '"idle" | "submitting" | "success" | "error"',
			description:
				"ContactSection: `submitting` marks the form busy; `success` folds ContactSectionFields away and ContactSectionSuccess in.",
			default: "idle",
			control: { kind: "none" },
		},
		{
			name: "href",
			type: "string",
			description: "ContactSectionChannelLink (required): a mailto:, tel: or page URL.",
			control: { kind: "none" },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description:
				"ContactSection: ContactSectionHeader, ContactSectionChannels of ContactSectionChannel (icon, title, detail, link), then ContactSectionForm with ContactSectionFormHeader, ContactSectionFields and ContactSectionSuccess.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"The highlight, titles and fold change in place; the check appears already drawn and underlines without drawing in.",
		behaviour: [
			"One card surface glides to the chosen channel over 250ms, the same colour as the form it routes; the first placement jumps instead of sliding.",
			"The chosen channel's icon tile fills with the primary colour as the highlight arrives.",
			"The form title and description blur up 4px into place on each channel change.",
			"On success the fields fold away on grid rows as the note folds in, and its check draws 150ms later.",
			"A channel link's underline draws in from the left on hover.",
		],
	},
	a11y: {
		keyboard: [],
		notes: [
			"A section labelled by its h2; the form is labelled by ContactSectionFormTitle.",
			"Channels are a list of h3 headings with real links; when pickable they form a radio group, each card a radio named by its title, so arrow keys move the choice.",
			"The success note is a polite status region; folded fields are inert.",
			"The form is yours: label every field and announce the result in a status region.",
		],
	},
	guidance: {
		when: ["A contact, sales or support page."],
		whenNot: [
			{ text: "A one-field email capture.", use: "newsletter-signup" },
			{ text: "Sign in or sign up.", use: "auth-form" },
		],
		responsive: [
			"Split stacks the form under the channels below 56rem.",
			"Stacked channel cards wrap at 15rem each; the highlight follows them across rows.",
		],
		performance: ["No JS of its own; the form is a plain <form> you handle."],
		ai: [
			"Two to four channels, each with an icon, one link and a `value` when they route the form.",
			"Keep the form title and description per channel short: they swap on every pick.",
			"Ask only for what you need: name, email and a message is enough.",
		],
	},
	licenseOrigin: {
		source: "cnblocks",
		url: "https://sv-blocks.vercel.app",
		license: "MIT",
		copyright: "Copyright (c) 2026 Sikandar Bhide",
	},
	impl: {
		react: { entry: "ContactSection" },
		svelte: { entry: "ContactSection" },
	},
	keywords: ["contact", "form", "support", "sales", "email", "section"],
});
