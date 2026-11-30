import { tv, type VariantProps } from "tailwind-variants";

/** Always a night scene: the root matches the shader's darkest sky so loading never flashes. */
export const nightSky = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-[#04060e] text-white",
		canvas:
			"pointer-events-none absolute inset-0 block size-full transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)]",
		content: "relative z-10 grid size-full place-items-center",
	},
	variants: {
		/** `stars` is a twinkling field with meteors; `eclipse` a rim of light rising from below. */
		variant: {
			stars: {},
			// The copy sits above the rim.
			eclipse: { content: "pb-[14%]" },
		},
		tone: { primary: {}, violet: {}, ember: {}, mint: {} },
		speed: { slow: {}, normal: {}, fast: {} },
		position: {
			absolute: { root: "absolute" },
			fixed: { root: "fixed" },
		},
		// Transparent until the first frame is drawn; the root's night shows without WebGL.
		webgl: {
			true: {},
			false: { canvas: "opacity-0" },
		},
	},
	defaultVariants: {
		variant: "stars",
		tone: "primary",
		speed: "normal",
		position: "absolute",
		webgl: false,
	},
});

export type NightSkyVariant = NonNullable<VariantProps<typeof nightSky>["variant"]>;
export type NightSkyTone = NonNullable<VariantProps<typeof nightSky>["tone"]>;
export type NightSkySpeed = NonNullable<VariantProps<typeof nightSky>["speed"]>;
export type NightSkyPosition = NonNullable<VariantProps<typeof nightSky>["position"]>;

/** The CSS colour each tone tints the glow with. */
export const NIGHT_SKY_COLOR: Record<NightSkyTone, string> = {
	primary: "var(--primary)",
	violet: "var(--violet)",
	ember: "var(--chart-2)",
	mint: "var(--success)",
};

/** Scene seconds per real second. */
export const NIGHT_SKY_SPEED: Record<NightSkySpeed, number> = {
	slow: 0.5,
	normal: 1,
	fast: 2,
};

/** Shader branch per variant. */
export const NIGHT_SKY_MODE: Record<NightSkyVariant, number> = {
	stars: 0,
	eclipse: 1,
};
