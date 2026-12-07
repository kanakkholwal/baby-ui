import { tv, type VariantProps } from "tailwind-variants";

// The reference rail sits above the prompt: square tiles, each tagged with what the agent takes from it.
export const imageComposer = tv({
	slots: {
		rail: "m-0 flex min-w-0 list-none snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
		tile: [
			"group/reference relative size-18 shrink-0 snap-start overflow-hidden rounded-xl bg-muted",
			"transition-[scale,opacity] duration-(--duration-spring-snappy) ease-(--ease-spring-snappy) starting:scale-90 starting:opacity-0 motion-reduce:transition-none",
		],
		image:
			"size-full object-cover transition-[filter,opacity] duration-(--duration-base) data-[uploading=true]:opacity-60 data-[uploading=true]:blur-[1px]",
		// The role reads over any picture: a frosted pill pinned to the tile's foot.
		role: [
			"absolute inset-x-1 bottom-1 inline-flex h-5 items-center justify-center gap-0.5 rounded-full bg-background/85 px-1.5 font-medium text-2xs text-foreground backdrop-blur-sm outline-none",
			"transition-colors duration-(--duration-fast) hover:bg-background focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none [&_svg]:size-2.5 [&_svg]:opacity-60",
			// A 20px chip, so the hit area reaches 28px tall without moving the pill.
			"after:absolute after:inset-x-0 after:-inset-y-1",
		],
		remove: [
			"absolute top-1 right-1 grid size-5 place-items-center rounded-full bg-foreground/70 text-background opacity-0 outline-none backdrop-blur-sm",
			"transition-opacity duration-(--duration-fast) group-hover/reference:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 [&_svg]:size-3",
			"after:absolute after:-inset-1.5",
		],
		progress:
			"absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-background/60",
		progressFill:
			"h-full rounded-full bg-background transition-[width] duration-(--duration-base) ease-(--ease-ui-out)",
		add: [
			"grid shrink-0 snap-start place-items-center rounded-xl bg-foreground/[0.04] text-muted-foreground outline-none",
			"transition-colors duration-(--duration-fast) hover:bg-foreground/[0.07] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
			"data-[dragging=true]:bg-primary/10 data-[dragging=true]:text-primary disabled:pointer-events-none disabled:opacity-50",
		],
		addEmpty: "h-18 flex-1 grid-flow-col gap-2.5 px-4 text-left",
		addHint: "block font-normal text-muted-foreground text-xs",
		// A shape drawn from its ratio, centred in a 16px box so every chip icon lines up.
		aspect: "grid size-4 shrink-0 place-items-center",
		aspectShape: "rounded-[3px] border-[1.5px] border-current",
		grid: "grid size-4 shrink-0 gap-px",
		cell: "rounded-[2px] bg-current",
	},
	variants: {
		/** `framed` is Composer's rim around a body; `plain` a single card for a chat turn. */
		variant: {
			framed: { rail: "px-1 pt-0.5" },
			plain: { rail: "px-0.5" },
		},
	},
	defaultVariants: { variant: "framed" },
});

export type ImageComposerVariant = NonNullable<
	VariantProps<typeof imageComposer>["variant"]
>;
