import { tv, type VariantProps } from "tailwind-variants";

export const horizonGrid = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background text-foreground",
		canvas:
			"pointer-events-none absolute inset-0 block size-full transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)] [mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]",
		// The copy centres in the sky, above the horizon line.
		content:
			"relative z-10 grid h-[calc(var(--horizon-grid-horizon)*100%)] w-full place-items-center",
	},
	variants: {
		tone: { primary: {}, violet: {}, ember: {}, mono: {} },
		speed: { slow: {}, normal: {}, fast: {} },
		position: {
			absolute: { root: "absolute" },
			fixed: { root: "fixed" },
		},
		// Transparent until the first frame is drawn; nothing shows without WebGL.
		webgl: {
			true: {},
			false: { canvas: "opacity-0" },
		},
	},
	defaultVariants: {
		tone: "primary",
		speed: "normal",
		position: "absolute",
		webgl: false,
	},
});

export type HorizonGridTone = NonNullable<VariantProps<typeof horizonGrid>["tone"]>;
export type HorizonGridSpeed = NonNullable<VariantProps<typeof horizonGrid>["speed"]>;
export type HorizonGridPosition = NonNullable<
	VariantProps<typeof horizonGrid>["position"]
>;

/** The CSS colour each tone draws with. */
export const HORIZON_GRID_COLOR: Record<HorizonGridTone, string> = {
	primary: "var(--primary)",
	violet: "var(--violet)",
	ember: "var(--chart-2)",
	mono: "var(--foreground)",
};

/** Scene seconds per real second. */
export const HORIZON_GRID_SPEED: Record<HorizonGridSpeed, number> = {
	slow: 0.4,
	normal: 1,
	fast: 2,
};
