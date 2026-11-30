import { tv, type VariantProps } from "tailwind-variants";

export const ridgelines = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background text-foreground",
		canvas:
			"pointer-events-none absolute inset-0 block size-full [mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]",
		// A soft clearing behind centred copy, so the ridges never cross the words at full strength.
		veil: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_38%_30%_at_50%_50%,var(--background)_45%,transparent)]",
		content: "relative z-10 grid size-full place-items-center",
	},
	variants: {
		tone: { primary: {}, violet: {}, ember: {}, mono: {} },
		speed: { slow: {}, normal: {}, fast: {} },
		position: {
			absolute: { root: "absolute" },
			fixed: { root: "fixed" },
		},
	},
	defaultVariants: { tone: "primary", speed: "normal", position: "absolute" },
});

export type RidgelinesTone = NonNullable<VariantProps<typeof ridgelines>["tone"]>;
export type RidgelinesSpeed = NonNullable<VariantProps<typeof ridgelines>["speed"]>;
export type RidgelinesPosition = NonNullable<VariantProps<typeof ridgelines>["position"]>;

/** The theme token each tone draws with. */
export const RIDGELINES_TOKEN: Record<RidgelinesTone, string> = {
	primary: "--primary",
	violet: "--violet",
	ember: "--chart-2",
	mono: "--foreground",
};

/** Scene seconds per real second. */
export const RIDGELINES_SPEED: Record<RidgelinesSpeed, number> = {
	slow: 0.4,
	normal: 1,
	fast: 1.8,
};
