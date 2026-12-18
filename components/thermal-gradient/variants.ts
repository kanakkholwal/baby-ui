import { tv, type VariantProps } from "tailwind-variants";
import { GRADIENT_MONO_RAMP, gradientField } from "../lib/gradient-field";

export const thermalGradient = tv({
	extend: gradientField,
	variants: {
		/** The heat map, cold to hot; the record below holds each one. */
		tone: { infrared: {}, ember: {}, night: {}, mono: {} },
	},
	defaultVariants: { tone: "infrared" },
});

export type ThermalGradientVariant = NonNullable<
	VariantProps<typeof thermalGradient>["variant"]
>;
export type ThermalGradientTone = NonNullable<
	VariantProps<typeof thermalGradient>["tone"]
>;
export type ThermalGradientSpeed = NonNullable<
	VariantProps<typeof thermalGradient>["speed"]
>;
export type ThermalGradientPosition = NonNullable<
	VariantProps<typeof thermalGradient>["position"]
>;

/** Heat maps rather than two-hue ramps: each step is its own temperature. */
export const THERMAL_GRADIENT_TONES: Record<ThermalGradientTone, readonly string[]> = {
	infrared: [
		"color-mix(in oklch, var(--info) 14%, var(--background))",
		"color-mix(in oklch, var(--info) 45%, var(--background))",
		"var(--violet)",
		"var(--destructive)",
		"color-mix(in oklch, var(--warning) 70%, var(--foreground))",
	],
	ember: [
		"color-mix(in oklch, var(--destructive) 12%, var(--background))",
		"color-mix(in oklch, var(--destructive) 30%, var(--background))",
		"var(--chart-2)",
		"var(--warning)",
		"color-mix(in oklch, var(--warning) 25%, var(--foreground))",
	],
	night: [
		"color-mix(in oklch, var(--success) 12%, var(--background))",
		"color-mix(in oklch, var(--success) 25%, var(--background))",
		"var(--success)",
		"color-mix(in oklch, var(--success) 55%, var(--foreground))",
		"var(--foreground)",
	],
	mono: GRADIENT_MONO_RAMP,
};
