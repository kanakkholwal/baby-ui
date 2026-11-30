import { tv, type VariantProps } from "tailwind-variants";

export const constellation = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background text-foreground",
		canvas:
			"pointer-events-none absolute inset-0 block size-full [mask-image:radial-gradient(ellipse_80%_90%_at_50%_50%,#000_45%,transparent_100%)]",
		// A soft clearing behind centred copy, so the links never cross the words at full strength.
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

export type ConstellationTone = NonNullable<VariantProps<typeof constellation>["tone"]>;
export type ConstellationSpeed = NonNullable<VariantProps<typeof constellation>["speed"]>;
export type ConstellationPosition = NonNullable<
	VariantProps<typeof constellation>["position"]
>;

/** The theme token each tone draws with. */
export const CONSTELLATION_TOKEN: Record<ConstellationTone, string> = {
	primary: "--primary",
	violet: "--violet",
	ember: "--chart-2",
	mono: "--foreground",
};

/** Scene seconds per real second. */
export const CONSTELLATION_SPEED: Record<ConstellationSpeed, number> = {
	slow: 0.5,
	normal: 1,
	fast: 2,
};
