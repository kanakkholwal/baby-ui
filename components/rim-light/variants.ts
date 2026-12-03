import { tv, type VariantProps } from "tailwind-variants";

export const rimLight = tv({
	slots: {
		root: "relative isolate",
		surface: "absolute inset-0",
		content: "relative",
	},
	variants: {
		// `ghost` paints nothing behind the light, for a host that keeps its own background.
		variant: {
			surface: { surface: "bg-card shadow-xs" },
			ghost: { surface: "hidden" },
		},
	},
	defaultVariants: { variant: "surface" },
});

export const rimLightBeam = tv({
	slots: {
		clip: "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[450ms] ease-(--ease-smooth) data-[active=false]:opacity-0 data-[active=false]:[&_.rim-light-dash]:[animation-play-state:paused]",
		svg: "block size-full",
		layer: "rim-light-dash fill-none [stroke-linecap:round]",
	},
	variants: {
		// `bloom` drops the line and tight glow: a soft wash for a thinner beam to lead.
		variant: { line: {}, bloom: {} },
		tone: {
			iridescent: {
				clip: "[--rim-light-1:#5eead4] [--rim-light-2:#46baec] [--rim-light-3:#e633a4] [--rim-light-4:#00faa7]",
			},
			primary: {
				clip: "[--rim-light-1:var(--info)] [--rim-light-2:var(--primary)] [--rim-light-3:var(--violet)] [--rim-light-4:var(--primary)]",
			},
			mono: {
				clip: "[--rim-light-1:var(--muted-foreground)] [--rim-light-2:var(--foreground)] [--rim-light-3:var(--foreground)] [--rim-light-4:var(--muted-foreground)]",
			},
		},
	},
	defaultVariants: { variant: "line", tone: "iridescent" },
});

export type RimLightVariant = NonNullable<VariantProps<typeof rimLight>["variant"]>;
export type RimLightBeamVariant = NonNullable<
	VariantProps<typeof rimLightBeam>["variant"]
>;
export type RimLightBeamTone = NonNullable<VariantProps<typeof rimLightBeam>["tone"]>;

// Gradient stops left to right; the centre is a blend of the middle two so it never washes to white.
export const RIM_LIGHT_STOPS = [
	{ offset: "0%", color: "var(--rim-light-1)" },
	{ offset: "30%", color: "var(--rim-light-2)" },
	{ offset: "50%", color: "color-mix(in oklab, var(--rim-light-2), var(--rim-light-3))" },
	{ offset: "70%", color: "var(--rim-light-3)" },
	{ offset: "100%", color: "var(--rim-light-4)" },
];
