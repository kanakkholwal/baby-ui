import { tv, type VariantProps } from "tailwind-variants";

// A rim around an inset body, like Card's `well`: header and footer sit on the rim.
export const diffTable = tv({
	slots: {
		root: "@container w-full rounded-2xl bg-card p-1",
		header: "flex items-center justify-between gap-3 px-3 pt-2 pb-2.5",
		title: "font-medium text-foreground text-sm",
		counts: "flex items-center gap-1.5",
		body: "overflow-hidden rounded-[calc(var(--radius-2xl)-0.25rem)] bg-background shadow-(--surface-shadow)",
		table: "w-full table-fixed border-collapse text-left",
		head: "h-8 px-3 font-medium text-muted-foreground text-xs first:w-9 first:px-0 last:w-11",
		category: "w-[28%] @max-[26rem]:hidden",
		detail: "w-[34%]",
		footer: "flex min-h-12 items-center justify-between gap-3 px-3 pt-2.5 pb-1.5",
		hint: "text-muted-foreground text-xs",
	},
});

// Each changed row reads like a diff line: a coloured sign, a tint, and its own checkbox.
export const diffRow = tv({
	slots: {
		row: "card-fade-up border-border border-t transition-colors duration-(--duration-fast) motion-reduce:transition-none",
		sign: "text-center font-mono font-semibold text-sm",
		label: "truncate px-3 py-2.5 font-medium text-sm",
		category: "px-3 py-2.5 @max-[26rem]:hidden",
		detail: "truncate px-3 py-2.5 font-mono text-xs",
		check: "pr-3 text-right",
	},
	variants: {
		change: {
			removed: { sign: "text-destructive-strong" },
			added: { sign: "text-success-strong" },
		},
		included: {
			true: {},
			false: {
				sign: "text-muted-foreground/60",
				label: "text-muted-foreground line-through decoration-muted-foreground/40",
				detail: "text-muted-foreground/70",
			},
		},
		locked: {
			true: {},
			false: { row: "cursor-pointer" },
		},
	},
	compoundVariants: [
		{
			change: "removed",
			included: true,
			class: {
				row: "bg-destructive/[0.07]",
				label: "text-destructive-strong",
				detail: "text-destructive-strong line-through decoration-destructive/40",
			},
		},
		{
			change: "added",
			included: true,
			class: {
				row: "bg-success/[0.08]",
				label: "text-success-strong",
				detail: "text-success-strong",
			},
		},
		{
			change: "removed",
			included: true,
			locked: false,
			class: { row: "hover:bg-destructive/[0.11]" },
		},
		{
			change: "added",
			included: true,
			locked: false,
			class: { row: "hover:bg-success/[0.12]" },
		},
		{ included: false, locked: false, class: { row: "hover:bg-foreground/[0.03]" } },
	],
	defaultVariants: { change: "removed", included: true, locked: false },
});

export type DiffRowChange = NonNullable<VariantProps<typeof diffRow>["change"]>;
