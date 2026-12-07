import { tv, type VariantProps } from "tailwind-variants";

// A script, not a text box: each line is a speaker chip, the words, and a preview.
export const audioComposer = tv({
	slots: {
		script: "m-0 flex list-none flex-col gap-0.5 p-0 pb-1",
		line: [
			"group/line grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2 rounded-xl px-1 py-1",
			"focus-within:bg-foreground/[0.03] hover:bg-foreground/[0.03] starting:translate-y-1 starting:opacity-0",
			"transition-[opacity,translate,background-color] duration-(--duration-fast) ease-(--ease-ui-out) motion-reduce:transition-none",
		],
		voice: [
			"inline-flex h-7 max-w-28 items-center gap-1.5 rounded-full py-0.5 pr-2 pl-1 font-medium text-foreground text-xs outline-none",
			"transition-[color,background-color,scale] duration-(--duration-fast) active:scale-(--press-scale) hover:bg-foreground/[0.06] focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:bg-foreground/[0.06] data-[state=open]:bg-foreground/[0.06] disabled:pointer-events-none",
		],
		voiceName: "truncate",
		// Voice Orb's pigment in miniature: a lit sphere that swirls only while its voice speaks.
		orb: [
			"relative isolate size-5 shrink-0 overflow-hidden rounded-full",
			"bg-[radial-gradient(circle_at_34%_30%,var(--orb-light),var(--orb-base)_52%,var(--orb-dark))]",
			"shadow-[inset_0_-1px_2px_rgb(0_0_0/0.28),0_1px_2px_rgb(0_0_0/0.12)]",
			"before:absolute before:-inset-1/4 before:bg-[conic-gradient(from_0deg,transparent,rgb(255_255_255/0.35),transparent_45%)] before:opacity-0 before:transition-opacity before:duration-(--duration-base)",
			"data-[speaking=true]:before:animate-spin data-[speaking=true]:before:opacity-100 data-[speaking=true]:before:[animation-duration:2.4s] motion-reduce:before:animate-none",
			"after:absolute after:top-[16%] after:left-[24%] after:size-[30%] after:rounded-full after:bg-white/55 after:blur-[1.5px]",
		],
		text: "min-w-0",
		actions: "flex items-center gap-0.5",
		action: [
			"grid size-7 place-items-center rounded-full text-muted-foreground outline-none [&_svg]:size-3.5",
			"transition-[color,background-color,opacity,scale] duration-(--duration-fast) active:scale-(--press-scale-icon) hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
		],
		// Remove waits behind the row's hover or focus so a long script stays calm; touch always shows it.
		remove:
			"opacity-0 group-focus-within/line:opacity-100 group-hover/line:opacity-100 pointer-coarse:opacity-100",
		playing: "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
		bars: "flex h-3 items-end gap-px",
		bar: "speak-bar w-0.5 rounded-full bg-current",
		add: [
			"inline-flex h-7 items-center gap-1.5 self-start rounded-full px-2 font-medium text-muted-foreground text-xs outline-none",
			"transition-[color,background-color,scale] duration-(--duration-fast) active:scale-(--press-scale) hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5",
		],
		length:
			"inline-flex items-center gap-1 px-1 text-muted-foreground text-sm tabular-nums",
	},
	variants: {
		/** `framed` is Composer's rim around a body; `plain` a single card for a chat turn. */
		variant: {
			framed: { script: "px-1 pt-1" },
			plain: { script: "pt-0.5" },
		},
	},
	defaultVariants: { variant: "framed" },
});

export type AudioComposerVariant = NonNullable<
	VariantProps<typeof audioComposer>["variant"]
>;
