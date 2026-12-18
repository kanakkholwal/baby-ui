"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { GRADIENT_FIELD_FINISH, GRADIENT_FIELD_SPEED } from "../../lib/gradient-field";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { mountThermalGradient } from "../heat";
import {
	THERMAL_GRADIENT_TONES,
	type ThermalGradientPosition,
	type ThermalGradientSpeed,
	type ThermalGradientTone,
	type ThermalGradientVariant,
	thermalGradient,
} from "../variants";

export type {
	ThermalGradientPosition,
	ThermalGradientSpeed,
	ThermalGradientTone,
	ThermalGradientVariant,
};

export interface ThermalGradientProps {
	/** Surface finish: `smooth`, `grain` or `dots`. */
	variant?: ThermalGradientVariant;
	tone?: ThermalGradientTone;
	speed?: ThermalGradientSpeed;
	position?: ThermalGradientPosition;
	/** Light strength, 0 to 2. */
	intensity?: number;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive?: boolean;
	className?: string;
	children?: ReactNode;
}

/** A heat map with rising plumes, drawn in WebGL. */
export function ThermalGradient({
	variant = "smooth",
	tone = "infrared",
	speed = "normal",
	position = "absolute",
	intensity = 1,
	interactive = true,
	className,
	children,
}: ThermalGradientProps) {
	const colors = THERMAL_GRADIENT_TONES[tone];
	const { root, canvas, webgl } = useCanvasEngine(
		mountThermalGradient,
		{
			colors,
			speed: GRADIENT_FIELD_SPEED[speed],
			intensity,
			finish: GRADIENT_FIELD_FINISH[variant],
			flag: 0,
			interactive,
		},
		[tone, speed, intensity, variant, interactive],
	);
	const s = thermalGradient({ variant, tone, speed, position, webgl });
	const fallback: CSSProperties & Record<`--${string}`, string> = {
		"--field-a": colors[2] ?? "",
		"--field-b": colors[3] ?? "",
	};

	return (
		<div
			ref={root}
			data-slot="thermal-gradient"
			data-variant={variant}
			style={fallback}
			className={cn(s.root(), className)}
		>
			<div aria-hidden className={s.fallback()} />
			<canvas ref={canvas} aria-hidden className={s.canvas()} />
			{children ? <div className={s.content()}>{children}</div> : null}
		</div>
	);
}
