import { tv, type VariantProps } from "tailwind-variants";
import { GRADIENT_MONO_RAMP, gradientField } from "../lib/gradient-field";

export const meshGradient = tv({
	extend: gradientField,
	variants: {
		/** The ground and four pool colours (a fifth is the mid pool turned); the record below holds each. */
		tone: { chart: {}, accent: {}, sunset: {}, mono: {} },
	},
	defaultVariants: { tone: "chart" },
});

export type MeshGradientVariant = NonNullable<
	VariantProps<typeof meshGradient>["variant"]
>;
export type MeshGradientTone = NonNullable<VariantProps<typeof meshGradient>["tone"]>;
export type MeshGradientSpeed = NonNullable<VariantProps<typeof meshGradient>["speed"]>;
export type MeshGradientPosition = NonNullable<
	VariantProps<typeof meshGradient>["position"]
>;

/** Pools, not a ramp: ground first, then the four pool colours. */
export const MESH_GRADIENT_TONES: Record<MeshGradientTone, readonly string[]> = {
	chart: [
		"color-mix(in oklch, var(--chart-1) 12%, var(--background))",
		"var(--chart-1)",
		"var(--chart-2)",
		"var(--chart-3)",
		"var(--chart-4)",
	],
	accent: [
		"color-mix(in oklch, var(--primary) 12%, var(--background))",
		"var(--primary)",
		"var(--violet)",
		"var(--info)",
		"color-mix(in oklch, var(--primary) 30%, var(--foreground))",
	],
	sunset: [
		"color-mix(in oklch, var(--chart-2) 12%, var(--background))",
		"var(--chart-2)",
		"var(--warning)",
		"var(--destructive)",
		"var(--violet)",
	],
	mono: GRADIENT_MONO_RAMP,
};
