"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { GRADIENT_FIELD_FINISH, GRADIENT_FIELD_SPEED } from "../../lib/gradient-field";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { mountMeshGradient } from "../mesh";
import {
	MESH_GRADIENT_TONES,
	type MeshGradientPosition,
	type MeshGradientSpeed,
	type MeshGradientTone,
	type MeshGradientVariant,
	meshGradient,
} from "../variants";

export type {
	MeshGradientPosition,
	MeshGradientSpeed,
	MeshGradientTone,
	MeshGradientVariant,
};

export interface MeshGradientProps {
	/** Surface finish: `smooth`, `grain` or `dots`. */
	variant?: MeshGradientVariant;
	tone?: MeshGradientTone;
	speed?: MeshGradientSpeed;
	position?: MeshGradientPosition;
	/** Light strength, 0 to 2. */
	intensity?: number;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive?: boolean;
	className?: string;
	children?: ReactNode;
}

/** Five drifting colour pools blending into each other, drawn in WebGL. */
export function MeshGradient({
	variant = "smooth",
	tone = "chart",
	speed = "normal",
	position = "absolute",
	intensity = 1,
	interactive = true,
	className,
	children,
}: MeshGradientProps) {
	const colors = MESH_GRADIENT_TONES[tone];
	const { root, canvas, webgl } = useCanvasEngine(
		mountMeshGradient,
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
	const s = meshGradient({ variant, tone, speed, position, webgl });
	const fallback: CSSProperties & Record<`--${string}`, string> = {
		"--field-a": colors[2] ?? "",
		"--field-b": colors[3] ?? "",
	};

	return (
		<div
			ref={root}
			data-slot="mesh-gradient"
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
