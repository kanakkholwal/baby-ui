import { tv, type VariantProps } from "tailwind-variants";

export const contactSection = tv({
	slots: {
		root: "@container/contact w-full bg-background text-foreground",
		inner:
			"mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-6 py-20 @3xl/contact:py-28",
		header: "grid max-w-2xl gap-4",
		title:
			"text-balance font-medium text-3xl tracking-tight @3xl/contact:text-4xl @5xl/contact:text-5xl",
		description: "text-pretty text-lg text-muted-foreground leading-relaxed",
		channels: "relative isolate grid gap-2",
		// One surface glides to the chosen channel, the same card colour as the form it routes.
		channelsPill:
			"pointer-events-none absolute top-0 left-0 -z-1 rounded-2xl bg-card opacity-0 shadow-xs ring-1 ring-border/60 data-[ready=true]:transition-[translate,width,height,opacity] data-[ready=true]:duration-(--duration-slow) data-[ready=true]:ease-(--ease-ui-out) motion-reduce:transition-none",
		channel: [
			"group/channel relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 gap-y-1 rounded-2xl p-4",
			"transition-[background-color,scale] duration-(--duration-fast) ease-(--ease-out-quart) motion-reduce:transition-none",
			"has-[[data-slot=contact-section-channel-choice]]:not-data-[selected=true]:hover:bg-foreground/[0.03]",
			"has-[[data-slot=contact-section-channel-choice]]:active:scale-(--press-scale-lg) has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
		],
		// A radio stretched over the card, so the whole card picks the channel; the link sits above it.
		channelChoice: "absolute inset-0 z-0 rounded-2xl outline-none",
		channelIcon: [
			"row-span-3 grid size-10 place-items-center rounded-xl bg-foreground/[0.05] text-muted-foreground [&_svg]:size-5",
			"transition-[background-color,color] duration-(--duration-slow) ease-(--ease-ui-out) motion-reduce:transition-none",
			"group-data-[selected=true]/channel:bg-primary group-data-[selected=true]/channel:text-primary-foreground",
		],
		channelTitle: "col-start-2 font-medium",
		// The underline draws in from the left on hover instead of popping on.
		channelLink: [
			"relative z-1 col-start-2 w-fit max-w-full truncate bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat text-primary text-sm",
			"rounded-sm outline-none transition-[background-size] duration-(--duration-slow) ease-(--ease-ui-out) hover:bg-size-[100%_1px] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
		],
		channelDetail: "col-start-2 text-muted-foreground text-sm",
		form: "grid w-full min-w-0 content-start rounded-3xl bg-card p-6 @xl/contact:p-8",
		formHeader: "grid gap-1.5 pb-6",
		formTitle: "font-medium text-xl",
		formDescription: "text-muted-foreground text-sm leading-relaxed",
		// Each title swap blurs up into place, so switching channel reads as the form re-addressing itself.
		swap: "inline-block transition-[opacity,translate,filter] duration-(--duration-slow) ease-(--ease-ui-out) starting:translate-y-1 starting:opacity-0 starting:blur-[2px] motion-reduce:transition-none",
		// Fields and the success note trade places by folding on grid rows.
		fold: "grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-(--duration-collapse) ease-(--ease-out-quad) data-[open=false]:grid-rows-[0fr] data-[open=false]:opacity-0 motion-reduce:transition-none",
		foldInner: "grid min-h-0 gap-5 overflow-hidden",
		success: "justify-items-start py-2",
		successMark: [
			"grid size-12 place-items-center rounded-full bg-success/12 text-success",
			"[&_path]:[stroke-dasharray:1] [&_path]:[stroke-dashoffset:1] [&_path]:transition-[stroke-dashoffset] [&_path]:delay-150 [&_path]:duration-(--duration-slow) [&_path]:ease-(--ease-ui-out)",
			"group-data-[open=true]/success:[&_path]:[stroke-dashoffset:0] motion-reduce:[&_path]:transition-none",
		],
	},
	variants: {
		variant: {
			// Copy and channels on the left, the form card spanning both rows on the right.
			split: {
				inner:
					"@4xl/contact:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @4xl/contact:items-start @4xl/contact:gap-x-16",
				channels: "-mx-4",
				form: "@4xl/contact:col-start-2 @4xl/contact:row-span-2 @4xl/contact:row-start-1",
			},
			// Centred header, a row of channel cards, then a narrower centred form.
			stacked: {
				header: "mx-auto justify-items-center text-center",
				channels: "@xl/contact:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]",
				form: "mx-auto max-w-xl",
			},
		},
	},
	defaultVariants: { variant: "split" },
});

export type ContactSectionVariant = NonNullable<
	VariantProps<typeof contactSection>["variant"]
>;

/** Where the message is: `success` folds the fields away for ContactSectionSuccess. */
export type ContactSectionStatus = "idle" | "submitting" | "success" | "error";
