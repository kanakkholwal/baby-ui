"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { GRADIENT_FIELD_FINISH, GRADIENT_FIELD_SPEED } from "../../lib/gradient-field";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import {
	WOVEN_GRADIENT_TONES,
	type WovenGradientPosition,
	type WovenGradientSpeed,
	type WovenGradientTone,
	type WovenGradientVariant,
	wovenGradient,
} from "../variants";
import { mountWovenGradient } from "../weave";

export type {
	WovenGradientPosition,
	WovenGradientSpeed,
	WovenGradientTone,
	WovenGradientVariant,
};

export interface WovenGradientProps {
	/** Surface finish: `smooth`, `grain` or `dots`. */
	variant?: WovenGradientVariant;
	tone?: WovenGradientTone;
	speed?: WovenGradientSpeed;
	position?: WovenGradientPosition;
	/** Light strength, 0 to 2. */
	intensity?: number;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive?: boolean;
	className?: string;
	children?: ReactNode;
}

/** A flowing gradient woven into twill cloth, drawn in WebGL. */
export function WovenGradient({
	variant = "smooth",
	tone = "indigo",
	speed = "normal",
	position = "absolute",
	intensity = 1,
	interactive = true,
	className,
	children,
}: WovenGradientProps) {
	const colors = WOVEN_GRADIENT_TONES[tone];
	const { root, canvas, webgl } = useCanvasEngine(
		mountWovenGradient,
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
	const s = wovenGradient({ variant, tone, speed, position, webgl });
	const fallback: CSSProperties & Record<`--${string}`, string> = {
		"--field-a": colors[2] ?? "",
		"--field-b": colors[3] ?? "",
	};

	return (
		<div
			ref={root}
			data-slot="woven-gradient"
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
