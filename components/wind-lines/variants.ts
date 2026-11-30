import { tv, type VariantProps } from "tailwind-variants";

export const windLines = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background text-foreground",
		canvas:
			"pointer-events-none absolute inset-0 block size-full transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)] [mask-image:radial-gradient(ellipse_80%_90%_at_50%_50%,#000_45%,transparent_100%)]",
		// A soft clearing behind centred copy, so the lines never cross the words at full strength.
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

export type WindLinesTone = NonNullable<VariantProps<typeof windLines>["tone"]>;
export type WindLinesSpeed = NonNullable<VariantProps<typeof windLines>["speed"]>;
export type WindLinesPosition = NonNullable<VariantProps<typeof windLines>["position"]>;

/** The CSS colour each tone draws with. */
export const WIND_LINES_COLOR: Record<WindLinesTone, string> = {
	primary: "var(--primary)",
	violet: "var(--violet)",
	ember: "var(--chart-2)",
	mono: "var(--foreground)",
};

/** Scene seconds per real second. */
export const WIND_LINES_SPEED: Record<WindLinesSpeed, number> = {
	slow: 0.5,
	normal: 1,
	fast: 2,
};
