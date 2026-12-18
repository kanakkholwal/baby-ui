import { tv, type VariantProps } from "tailwind-variants";
import { GRADIENT_MONO_RAMP, gradientField, gradientRamp } from "../lib/gradient-field";

export const flutedGlass = tv({
	extend: gradientField,
	variants: {
		/** The colour pools behind the reeds; the record below holds each ramp. */
		tone: { ocean: {}, sunset: {}, orchid: {}, mono: {} },
	},
	defaultVariants: { tone: "ocean" },
});

export type FlutedGlassVariant = NonNullable<VariantProps<typeof flutedGlass>["variant"]>;
export type FlutedGlassTone = NonNullable<VariantProps<typeof flutedGlass>["tone"]>;
export type FlutedGlassSpeed = NonNullable<VariantProps<typeof flutedGlass>["speed"]>;
export type FlutedGlassPosition = NonNullable<
	VariantProps<typeof flutedGlass>["position"]
>;

export const FLUTED_GLASS_TONES: Record<FlutedGlassTone, readonly string[]> = {
	ocean: gradientRamp("var(--info)", "var(--primary)"),
	sunset: gradientRamp("var(--chart-2)", "var(--warning)"),
	orchid: gradientRamp("var(--violet)", "var(--chart-5)"),
	mono: GRADIENT_MONO_RAMP,
};
