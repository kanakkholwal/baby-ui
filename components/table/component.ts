import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { table as tableVariants } from "./variants";

const DENSITIES = ["comfortable", "compact"];
const VARIANTS = ["default", "framed"];

export const table = defineComponent({
	slug: "table",
	name: "Table",
	description:
		"Semantic table parts (header, body, footer, row, head, cell, caption) with hairline row dividers and an optional bordered edge.",
	category: "base",
	status: "stable",
	variants: variantsOf(tableVariants, ["variant", "density", "bordered"]),
	props: [
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description: "Bordered grid, or a card rim around a rounded inset body.",
			default: "default",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "density",
			type: DENSITIES.map((v) => `"${v}"`).join(" | "),
			description:
				"Row height for every TableHead/TableCell inside, set once on Table and read by its children.",
			default: "comfortable",
			control: { kind: "select", options: DENSITIES },
		},
		{
			name: "bordered",
			type: "boolean",
			description:
				"Adds the classic hairline edge around the default variant and under its header. Tables are borderless by default.",
			default: false,
			control: { kind: "boolean" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "No motion beyond the shared row hover/selected colour transition.",
		behaviour: [
			"Density is set once on `<Table density>` and read by every `TableHead`/`TableCell` beneath it, so nested cells never repeat the prop.",
		],
	},
	a11y: {
		keyboard: [],
		notes: [
			"A real `<table>`/`<thead>`/`<tbody>`/`<tr>`/`<th>`/`<td>` tree; no ARIA role overrides needed.",
			'Mark a selected row with `data-state="selected"` (or `aria-selected`) to pick up the built-in selected-row background.',
		],
	},
	impl: {
		react: {
			entry: "Table",
		},
		svelte: {
			entry: "Table",
		},
	},
	keywords: ["table", "data", "grid", "rows", "columns"],
});
