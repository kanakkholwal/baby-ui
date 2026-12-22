/** Stroke paths on a 24px grid, drawn by the demos' inline icon. */
export type NavMenuIcon = readonly string[];

const ICON = {
	layers: [
		"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
	],
	server: [
		"M4 3h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		"M4 13h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z",
		"M6 7h.01",
		"M6 17h.01",
	],
	database: [
		"M21 5c0 1.66-4 3-9 3S3 6.66 3 5s4-3 9-3 9 1.34 9 3z",
		"M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5",
		"M3 12c0 1.66 4 3 9 3s9-1.34 9-3",
	],
	globe: [
		"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
		"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		"M2 12h20",
	],
	cart: [
		"M2 3h2l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L22 8H5.1",
		"M8 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
		"M19 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
	],
	landmark: [
		"M3 22h18",
		"M6 18v-7",
		"M10 18v-7",
		"M14 18v-7",
		"M18 18v-7",
		"M12 2l8 5H4z",
	],
	heart: [
		"M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z",
		"M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3",
	],
	film: [
		"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		"M7 3v18",
		"M17 3v18",
		"M3 12h18",
		"M3 7.5h4M3 16.5h4M17 7.5h4M17 16.5h4",
	],
	cap: ["M22 10 12 5 2 10l10 5 10-5z", "M6 12v5c3 3 9 3 12 0v-5", "M22 10v6"],
	building: [
		"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z",
		"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
		"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
		"M10 6h4M10 10h4M10 14h4M10 18h4",
	],
	braces: [
		"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1",
		"M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
	],
	rocket: [
		"M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z",
		"M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z",
		"M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0",
		"M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5",
	],
	list: ["M3 6h.01M3 12h.01M3 18h.01", "M8 6h13M8 12h13M8 18h13"],
	lambda: ["M5 4h2.5a1 1 0 0 1 .9.6L17 20h2", "M5 20l5.5-10"],
	image: [
		"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		"M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
		"M21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21",
	],
	terminal: [
		"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		"M7 9l3 3-3 3",
		"M13 15h4",
	],
	key: [
		"M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z",
		"M12.3 11.7 4 20",
		"M7.5 16.5l2 2M5 19l1.5 1.5",
	],
	clock: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
	chart: ["M3 3v18h18", "M8 17v-5", "M13 17V8", "M18 17v-3"],
	branch: [
		"M6 3v12",
		"M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
		"M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
		"M18 9a9 9 0 0 1-9 9",
	],
	chevronRight: ["M9 18l6-6-6-6"],
	arrowRight: ["M5 12h14", "M12 5l7 7-7 7"],
} satisfies Record<string, NavMenuIcon>;

export const NAV_MENU_ICON = ICON;

/** Sample site map for the navigation-menu demos; real apps pass their own. */
export const NAV_MENU_PRODUCTS = {
	label: "Products",
	feature: {
		icon: ICON.layers,
		title: "One platform",
		description: "Your app, its database and its files, deployed together.",
		cta: { href: "#platform", label: "Explore the platform" },
	},
	links: [
		{
			href: "#hosting",
			icon: ICON.server,
			title: "Hosting",
			description: "Deploy from Git, with a preview URL for every branch",
		},
		{
			href: "#database",
			icon: ICON.database,
			title: "SQL Database",
			description: "Managed Postgres with backups and read replicas",
		},
		{
			href: "#cdn",
			icon: ICON.globe,
			title: "CDN",
			description: "Cache and serve your files and images from the edge",
		},
	],
} as const;

export const NAV_MENU_SOLUTIONS = {
	label: "Solutions",
	links: [
		{
			href: "#ecommerce",
			icon: ICON.cart,
			title: "Ecommerce",
			description: "Storefronts, product catalogs and checkout flows for online retail",
		},
		{
			href: "#finance",
			icon: ICON.landmark,
			title: "Financial services",
			description:
				"Banking apps, payment flows and insurance portals for regulated teams",
		},
		{
			href: "#healthcare",
			icon: ICON.heart,
			title: "Healthcare",
			description: "Patient portals, scheduling and health records for care providers",
		},
		{
			href: "#media",
			icon: ICON.film,
			title: "Media",
			description: "News sites, publishing tools and video streaming for media companies",
		},
		{
			href: "#education",
			icon: ICON.cap,
			title: "Education",
			description: "Learning platforms, course sites and student portals for schools",
		},
		{
			href: "#public-sector",
			icon: ICON.building,
			title: "Public sector",
			description: "Government services and civic sites for cities, states and agencies",
		},
	],
	footer: {
		cta: { href: "#industries", label: "See all industries" },
		links: [
			{ href: "#sales", label: "Sales" },
			{ href: "#careers", label: "Careers" },
			{ href: "#partners", label: "Partners" },
			{ href: "#status", label: "Status" },
			{ href: "#support", label: "Support" },
		],
	},
} as const;

export const NAV_MENU_DEVELOPERS = {
	label: "Developers",
	links: [
		{
			href: "#docs",
			icon: ICON.braces,
			title: "Documentation",
			description: "Guides, API references and code samples for every product",
		},
		{
			href: "#quickstart",
			icon: ICON.rocket,
			title: "Quickstart",
			description: "Go from an empty folder to a deployed app, step by step",
		},
		{
			href: "#changelog",
			icon: ICON.list,
			title: "Changelog",
			description: "New features, fixes and updates to the platform",
		},
	],
	group: {
		label: "Guides by product",
		links: [
			{ href: "#functions", icon: ICON.lambda, title: "Functions" },
			{ href: "#databases", icon: ICON.database, title: "Databases" },
			{ href: "#queues", icon: ICON.layers, title: "Queues" },
			{ href: "#jobs", icon: ICON.clock, title: "Scheduled jobs" },
			{ href: "#images", icon: ICON.image, title: "Image resizing" },
			{ href: "#analytics", icon: ICON.chart, title: "Analytics" },
			{ href: "#logs", icon: ICON.terminal, title: "Logs" },
			{ href: "#domains", icon: ICON.globe, title: "Domains" },
			{ href: "#secrets", icon: ICON.key, title: "Secrets" },
			{ href: "#previews", icon: ICON.branch, title: "Preview branches" },
		],
	},
} as const;

export const NAV_MENU_LINKS = [{ href: "#customers", label: "Customers" }] as const;
