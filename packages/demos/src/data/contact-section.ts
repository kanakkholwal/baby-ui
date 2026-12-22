/** Each channel routes the form: picking one re-addresses its title, copy and reply time. */
export const CONTACT_SECTION = {
	title: "Talk to a person, not a queue",
	description:
		"Pick who you need and your note goes straight to them. A real person replies, usually within a working day.",
	channels: [
		{
			value: "sales",
			title: "Sales",
			link: { label: "sales@acme.dev", href: "mailto:sales@acme.dev" },
			detail: "Plans, invoices and volume pricing",
			// A tag: pricing.
			icon: [
				"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z",
				"M7.5 7.5h.01",
			],
			form: {
				title: "Message sales",
				description: "Tell us your team size and we will put a quote together.",
			},
		},
		{
			value: "support",
			title: "Support",
			link: { label: "help@acme.dev", href: "mailto:help@acme.dev" },
			detail: "Replies in under four hours on weekdays",
			// A life ring.
			icon: [
				"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
				"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
				"M4.9 4.9l4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3",
			],
			form: {
				title: "Ask support",
				description: "Include your workspace URL and what you expected to happen.",
			},
		},
		{
			value: "press",
			title: "Press",
			link: { label: "press@acme.dev", href: "mailto:press@acme.dev" },
			detail: "Logos, screenshots and interviews",
			// A newspaper.
			icon: [
				"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9c0-1.1.9-2 2-2h2",
				"M18 14h-8M15 18h-5",
				"M10 6h8v4h-8z",
			],
			form: {
				title: "Write to press",
				description: "Share your outlet and deadline so we can reply in time.",
			},
		},
	],
	form: {
		submit: "Send message",
		sending: "Sending",
		again: "Send another",
		sent: (name: string, team: string) =>
			`Thanks ${name}, ${team} has your note and will reply by email.`,
	},
} as const;
