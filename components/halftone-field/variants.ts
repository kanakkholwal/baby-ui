import { tv, type VariantProps } from "tailwind-variants";

export const halftoneField = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background text-foreground",
		canvas:
			"pointer-events-none absolute inset-0 block size-full transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)]",
		// A soft clearing behind centred copy, so the dots never cross the words at full strength.
		veil: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_38%_30%_at_50%_50%,var(--background)_45%,transparent)]",
		content: "relative z-10 grid size-full place-items-center",
	},
	variants: {
		/** `ripple` is two interfering waves; `drift` a rotated print screen; `dither` Bayer cells. */
		variant: {
			ripple: {
				canvas:
					"[mask-image:radial-gradient(ellipse_75%_85%_at_50%_45%,#000_35%,transparent_100%)]",
			},
			drift: {
				canvas:
					"[mask-image:radial-gradient(ellipse_80%_90%_at_50%_50%,#000_45%,transparent_100%)]",
			},
			dither: {
				canvas:
					"[mask-image:radial-gradient(ellipse_80%_90%_at_50%_50%,#000_45%,transparent_100%)]",
			},
		},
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
		variant: "ripple",
		tone: "primary",
		speed: "normal",
		position: "absolute",
		webgl: false,
	},
});

export type HalftoneFieldVariant = NonNullable<
	VariantProps<typeof halftoneField>["variant"]
>;
export type HalftoneFieldTone = NonNullable<VariantProps<typeof halftoneField>["tone"]>;
export type HalftoneFieldSpeed = NonNullable<VariantProps<typeof halftoneField>["speed"]>;
export type HalftoneFieldPosition = NonNullable<
	VariantProps<typeof halftoneField>["position"]
>;

/** The CSS colour each tone draws with. */
export const HALFTONE_FIELD_COLOR: Record<HalftoneFieldTone, string> = {
	primary: "var(--primary)",
	violet: "var(--violet)",
	ember: "var(--chart-2)",
	mono: "var(--foreground)",
};

/** Scene seconds per real second. */
export const HALFTONE_FIELD_SPEED: Record<HalftoneFieldSpeed, number> = {
	slow: 0.5,
	normal: 1,
	fast: 2,
};

/** Shader branch per variant. */
export const HALFTONE_FIELD_MODE: Record<HalftoneFieldVariant, number> = {
	ripple: 0,
	drift: 1,
	dither: 2,
};

/** Cells across the height when `cells` is unset: Bayer cells read best much finer. */
export const HALFTONE_FIELD_CELLS: Record<HalftoneFieldVariant, number> = {
	ripple: 34,
	drift: 46,
	dither: 120,
};
