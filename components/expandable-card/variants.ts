import { tv, type VariantProps } from "tailwind-variants";

// The track's column and the panel's row share one spring, so close mirrors open. Size moves through
// grid tracks, never width, and the panel keeps the open width so its content never reflows.
export const expandableCard = tv({
	slots: {
		track: [
			"@container grid w-full min-w-0 grid-cols-[min(var(--ec-w),100%)] justify-center",
			"transition-[grid-template-columns] duration-(--duration-spring-snappy) ease-(--ease-spring-snappy) motion-reduce:transition-none",
			"has-[>[data-open]]:grid-cols-[min(var(--ec-xw),100%)] has-[>[data-state=open]]:grid-cols-[min(var(--ec-xw),100%)]",
		],
		card: "group/expandable w-full min-w-0 overflow-hidden rounded-2xl bg-card",
		// Collapsible draws a leading chevron; the card shows its own chip at the trailing edge instead.
		trigger: [
			"group/trigger flex w-full items-center gap-3 rounded-none text-left outline-none",
			"transition-[background-color,box-shadow,scale] duration-(--duration-fast) hover:text-foreground active:scale-(--press-scale-lg) motion-reduce:transition-none",
			"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&>[data-slot=collapsible-icon]]:hidden",
		],
		media:
			"grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary [&_svg]:size-4.5",
		text: "min-w-0 flex-1",
		title: "block truncate font-medium text-foreground text-sm",
		description:
			"mt-0.5 block truncate font-normal text-muted-foreground text-xs tabular-nums",
		aside: "flex shrink-0 items-center gap-2",
		chip: [
			"grid size-7 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-muted-foreground [&_svg]:size-3.5",
			"transition-[rotate,background-color,color] duration-(--duration-base) ease-(--ease-ui-out) motion-reduce:transition-none",
			"group-hover/trigger:bg-foreground/10 group-hover/trigger:text-foreground",
			"group-data-[panel-open]/trigger:rotate-180 group-data-[state=open]/trigger:rotate-180",
		],
		panel: "p-0 text-muted-foreground text-sm",
		// Details rise in once the panel has room and drop out first on close, so they never squash.
		body: [
			"translate-y-1 opacity-0 transition-[opacity,translate] duration-(--duration-fast) ease-(--ease-ui-out) motion-reduce:transition-none",
			"group-data-open/expandable:translate-y-0 group-data-open/expandable:opacity-100 group-data-open/expandable:delay-(--duration-fast) group-data-open/expandable:duration-(--duration-base)",
			"group-data-[state=open]/expandable:translate-y-0 group-data-[state=open]/expandable:opacity-100 group-data-[state=open]/expandable:delay-(--duration-fast) group-data-[state=open]/expandable:duration-(--duration-base)",
		],
		footer: "mt-3 flex items-center justify-end gap-2",
	},
	variants: {
		/** `framed` lifts the header as a lid over a rim the details open into; `card` is one surface. */
		variant: {
			framed: {
				card: "p-1",
				trigger:
					"rounded-[calc(var(--radius-2xl)-0.25rem)] bg-background shadow-(--surface-shadow) hover:bg-[color-mix(in_oklab,var(--color-background),var(--color-foreground)_3%)]",
				panel: "w-[calc(min(var(--ec-xw),100cqw)-0.5rem)]",
			},
			card: {
				trigger: "rounded-2xl hover:bg-foreground/[0.03]",
				panel: "w-[min(var(--ec-xw),100cqw)]",
			},
		},
		size: {
			sm: { trigger: "min-h-13 px-3 py-2.5", body: "px-3 pt-2.5 pb-3" },
			default: { trigger: "min-h-16 px-4 py-3", body: "px-4 pt-3 pb-4" },
		},
	},
	defaultVariants: { variant: "framed", size: "default" },
});

export type ExpandableCardVariant = NonNullable<
	VariantProps<typeof expandableCard>["variant"]
>;
export type ExpandableCardSize = NonNullable<VariantProps<typeof expandableCard>["size"]>;
