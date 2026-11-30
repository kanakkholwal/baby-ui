import { tv, type VariantProps } from "tailwind-variants";

/** Always a shaded scene: the root matches the shader's shade so loading never flashes. */
export const dappledLight = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-[#0a2224] text-white",
		canvas:
			"pointer-events-none absolute inset-0 block size-full transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)]",
		content: "relative z-10 grid size-full place-items-center",
	},
	variants: {
		tone: { primary: {}, violet: {}, ember: {}, mint: {} },
		speed: { slow: {}, normal: {}, fast: {} },
		position: {
			absolute: { root: "absolute" },
			fixed: { root: "fixed" },
		},
		// Transparent until the first frame is drawn; the root's shade shows without WebGL.
		webgl: {
			true: {},
			false: { canvas: "opacity-0" },
		},
	},
	defaultVariants: { tone: "mint", speed: "normal", position: "absolute", webgl: false },
});

export type DappledLightTone = NonNullable<VariantProps<typeof dappledLight>["tone"]>;
export type DappledLightSpeed = NonNullable<VariantProps<typeof dappledLight>["speed"]>;
export type DappledLightPosition = NonNullable<
	VariantProps<typeof dappledLight>["position"]
>;

/** The CSS colour of the light per tone. */
export const DAPPLED_LIGHT_COLOR: Record<DappledLightTone, string> = {
	primary: "var(--primary)",
	violet: "var(--violet)",
	ember: "var(--chart-2)",
	mint: "var(--success)",
};

/** Scene seconds per real second. */
export const DAPPLED_LIGHT_SPEED: Record<DappledLightSpeed, number> = {
	slow: 0.5,
	normal: 1,
	fast: 2,
};
