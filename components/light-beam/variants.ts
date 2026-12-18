import { tv, type VariantProps } from "tailwind-variants";
import { GRADIENT_MONO_RAMP, gradientField, gradientRamp } from "../lib/gradient-field";

export const lightBeam = tv({
	extend: gradientField,
	variants: {
		/** The light's colour; the record below holds each ramp. `prism` splits it further. */
		tone: { ice: {}, solar: {}, violet: {}, mono: {} },
	},
	defaultVariants: { tone: "ice" },
});

export type LightBeamVariant = NonNullable<VariantProps<typeof lightBeam>["variant"]>;
export type LightBeamTone = NonNullable<VariantProps<typeof lightBeam>["tone"]>;
export type LightBeamSpeed = NonNullable<VariantProps<typeof lightBeam>["speed"]>;
export type LightBeamPosition = NonNullable<VariantProps<typeof lightBeam>["position"]>;

export const LIGHT_BEAM_TONES: Record<LightBeamTone, readonly string[]> = {
	ice: gradientRamp("var(--info)", "var(--primary)"),
	solar: gradientRamp("var(--warning)", "var(--chart-2)"),
	violet: gradientRamp("var(--violet)", "var(--primary)"),
	mono: GRADIENT_MONO_RAMP,
};
