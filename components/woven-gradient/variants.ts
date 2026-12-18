import { tv, type VariantProps } from "tailwind-variants";
import { GRADIENT_MONO_RAMP, gradientField, gradientRamp } from "../lib/gradient-field";

export const wovenGradient = tv({
	extend: gradientField,
	variants: {
		/** The dye of the cloth; the record below holds each ramp. */
		tone: { indigo: {}, wine: {}, moss: {}, mono: {} },
	},
	defaultVariants: { tone: "indigo" },
});

export type WovenGradientVariant = NonNullable<
	VariantProps<typeof wovenGradient>["variant"]
>;
export type WovenGradientTone = NonNullable<VariantProps<typeof wovenGradient>["tone"]>;
export type WovenGradientSpeed = NonNullable<VariantProps<typeof wovenGradient>["speed"]>;
export type WovenGradientPosition = NonNullable<
	VariantProps<typeof wovenGradient>["position"]
>;

export const WOVEN_GRADIENT_TONES: Record<WovenGradientTone, readonly string[]> = {
	indigo: gradientRamp("var(--primary)", "var(--violet)"),
	wine: gradientRamp("var(--destructive)", "var(--chart-4)"),
	moss: gradientRamp("var(--success)", "var(--chart-3)"),
	mono: GRADIENT_MONO_RAMP,
};
