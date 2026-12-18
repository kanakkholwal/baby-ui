import { tv, type VariantProps } from "tailwind-variants";
import { GRADIENT_MONO_RAMP, gradientField, gradientRamp } from "../lib/gradient-field";

export const glassRibbons = tv({
	extend: gradientField,
	variants: {
		/** Colours for the ribbon bodies and their rims; the record below holds each ramp. */
		tone: { aurora: {}, ember: {}, rose: {}, mono: {} },
	},
	defaultVariants: { tone: "aurora" },
});

export type GlassRibbonsVariant = NonNullable<
	VariantProps<typeof glassRibbons>["variant"]
>;
export type GlassRibbonsTone = NonNullable<VariantProps<typeof glassRibbons>["tone"]>;
export type GlassRibbonsSpeed = NonNullable<VariantProps<typeof glassRibbons>["speed"]>;
export type GlassRibbonsPosition = NonNullable<
	VariantProps<typeof glassRibbons>["position"]
>;

export const GLASS_RIBBONS_TONES: Record<GlassRibbonsTone, readonly string[]> = {
	aurora: gradientRamp("var(--primary)", "var(--violet)"),
	ember: gradientRamp("var(--chart-2)", "var(--chart-4)"),
	rose: gradientRamp("var(--destructive)", "var(--violet)"),
	mono: GRADIENT_MONO_RAMP,
};
