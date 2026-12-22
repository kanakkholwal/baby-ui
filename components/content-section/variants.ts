import { tv, type VariantProps } from "tailwind-variants";

// Scroll-driven, longhands only so no shorthand resets the timeline; without support the final frame shows.
const ON_VIEW =
	"motion-safe:supports-[animation-timeline:view()]:[animation-duration:auto] motion-safe:supports-[animation-timeline:view()]:[animation-fill-mode:both] motion-safe:supports-[animation-timeline:view()]:[animation-timing-function:linear] motion-safe:supports-[animation-timeline:view()]:[animation-timeline:view()]";

export const contentSection = tv({
	slots: {
		root: "@container/content w-full bg-background text-foreground",
		inner:
			"mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-6 py-20 @3xl/content:gap-16 @3xl/content:py-28",
		title:
			"max-w-2xl text-balance font-medium text-3xl tracking-tight @3xl/content:text-4xl @5xl/content:text-5xl",
		// Prose: muted paragraphs, with <strong> lifted to the foreground as a line worth keeping.
		body: "grid min-w-0 content-start gap-4 text-pretty text-muted-foreground leading-relaxed [&_strong]:font-medium [&_strong]:text-foreground",
		// The line to remember: a highlighter band sweeps under it as the reader scrolls to it.
		highlight: [
			"bg-transparent font-medium text-foreground [box-decoration-break:clone]",
			"bg-[linear-gradient(color-mix(in_oklch,var(--color-primary)_22%,transparent),color-mix(in_oklch,var(--color-primary)_22%,transparent))] bg-no-repeat bg-position-[0_88%] bg-size-[100%_0.42em]",
			ON_VIEW,
			"motion-safe:supports-[animation-timeline:view()]:[animation-name:content-section-mark] motion-safe:supports-[animation-timeline:view()]:[animation-range:entry_60%_cover_45%]",
		],
		// The image settles into its rim from a clipped inset as the section scrolls in.
		media: [
			"group/content-media relative min-w-0 overflow-hidden rounded-2xl bg-foreground/[0.03] p-1.5",
			"[&_img]:h-auto [&_img]:w-full [&_img]:rounded-[0.625rem] [&_img]:align-top",
			ON_VIEW,
			"motion-safe:supports-[animation-timeline:view()]:[animation-name:content-section-reveal] motion-safe:supports-[animation-timeline:view()]:[animation-range:entry_0%_cover_40%]",
		],
		stats:
			"mt-4 grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-6 border-border/60 border-t pt-6",
		stat: "grid content-start gap-1",
		statValue:
			"font-medium text-3xl text-foreground tabular-nums tracking-tight @3xl/content:text-4xl",
		statLabel: "text-pretty text-muted-foreground text-sm leading-snug",
		quote: "mt-4 grid gap-4 border-primary/40 border-l-2 pl-5 text-foreground",
		quoteText: "text-pretty text-lg leading-relaxed",
		quoteAuthor: "text-muted-foreground text-sm not-italic",
	},
	variants: {
		variant: {
			// Title across the top, then the media beside the prose from 48rem.
			split: {
				inner: "@3xl/content:grid-cols-2 @3xl/content:gap-x-16 @5xl/content:gap-x-24",
				title: "@3xl/content:col-span-full",
			},
			// Title and prose centred in a reading column, the media full width beneath.
			stacked: {
				title: "mx-auto text-center",
				body: "mx-auto max-w-2xl text-center",
				stats: "justify-items-center",
				stat: "justify-items-center",
				quote: "justify-items-center border-border/60 border-t border-l-0 pt-6 pl-0",
				media: "order-last",
			},
		},
	},
	defaultVariants: { variant: "split" },
});

export type ContentSectionVariant = NonNullable<
	VariantProps<typeof contentSection>["variant"]
>;
