"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { GRADIENT_FIELD_FINISH, GRADIENT_FIELD_SPEED } from "../../lib/gradient-field";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { mountGlassRibbons } from "../ribbons";
import {
	GLASS_RIBBONS_TONES,
	type GlassRibbonsPosition,
	type GlassRibbonsSpeed,
	type GlassRibbonsTone,
	type GlassRibbonsVariant,
	glassRibbons,
} from "../variants";

export type {
	GlassRibbonsPosition,
	GlassRibbonsSpeed,
	GlassRibbonsTone,
	GlassRibbonsVariant,
};

export interface GlassRibbonsProps {
	/** Surface finish: `smooth`, `grain` or `dots`. */
	variant?: GlassRibbonsVariant;
	tone?: GlassRibbonsTone;
	speed?: GlassRibbonsSpeed;
	position?: GlassRibbonsPosition;
	/** Light strength, 0 to 2. */
	intensity?: number;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive?: boolean;
	className?: string;
	children?: ReactNode;
}

/** Liquid-glass ribbons with colour-split rims, flowing in WebGL. */
export function GlassRibbons({
	variant = "smooth",
	tone = "aurora",
	speed = "normal",
	position = "absolute",
	intensity = 1,
	interactive = true,
	className,
	children,
}: GlassRibbonsProps) {
	const colors = GLASS_RIBBONS_TONES[tone];
	const { root, canvas, webgl } = useCanvasEngine(
		mountGlassRibbons,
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
	const s = glassRibbons({ variant, tone, speed, position, webgl });
	const fallback: CSSProperties & Record<`--${string}`, string> = {
		"--field-a": colors[2] ?? "",
		"--field-b": colors[3] ?? "",
	};

	return (
		<div
			ref={root}
			data-slot="glass-ribbons"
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
