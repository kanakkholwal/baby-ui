import { tv, type VariantProps } from "tailwind-variants";

/** Sea colours derive from `--dither-wave`; the deep band is dark enough for white copy. */
export const ditherWave = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background [--dither-wave-deep:color-mix(in_oklab,var(--dither-wave)_70%,black)]",
		art: "pointer-events-none absolute inset-0 block size-full",
		sky: "fill-[var(--dither-wave-deep)]",
		deep: "[stop-color:var(--dither-wave-deep)]",
		mid: "[stop-color:var(--dither-wave)]",
		pale: "[stop-color:color-mix(in_oklab,var(--dither-wave)_60%,var(--background))]",
		foam: "dither-wave-tide dither-wave-tide-slow fill-[color-mix(in_oklab,var(--dither-wave)_28%,var(--background))]",
		tide: "dither-wave-tide",
		content: "relative z-10 size-full",
	},
	variants: {
		tone: {
			primary: { root: "text-white [--dither-wave:var(--primary)]" },
			violet: { root: "text-white [--dither-wave:var(--violet)]" },
			ember: { root: "text-white [--dither-wave:var(--chart-2)]" },
			mono: { root: "text-background [--dither-wave:var(--foreground)]" },
		},
		speed: {
			slow: { root: "[--dither-wave-duration:12s]" },
			normal: { root: "[--dither-wave-duration:7s]" },
			fast: { root: "[--dither-wave-duration:4s]" },
		},
		position: {
			absolute: { root: "absolute" },
			fixed: { root: "fixed" },
		},
	},
	defaultVariants: { tone: "primary", speed: "normal", position: "absolute" },
});

export type DitherWaveTone = NonNullable<VariantProps<typeof ditherWave>["tone"]>;
export type DitherWaveSpeed = NonNullable<VariantProps<typeof ditherWave>["speed"]>;
export type DitherWavePosition = NonNullable<VariantProps<typeof ditherWave>["position"]>;

/** Crest outlines in the 1280x620 viewBox: the dithered sea, its foam fringe, the solid core. */
export const DITHER_WAVE_PATHS = {
	sea: "M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z",
	foam: "M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z",
	solid:
		"M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z",
} as const;
