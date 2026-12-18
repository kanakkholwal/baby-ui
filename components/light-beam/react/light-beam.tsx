"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { GRADIENT_FIELD_FINISH, GRADIENT_FIELD_SPEED } from "../../lib/gradient-field";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { mountLightBeam } from "../beam";
import {
	LIGHT_BEAM_TONES,
	type LightBeamPosition,
	type LightBeamSpeed,
	type LightBeamTone,
	type LightBeamVariant,
	lightBeam,
} from "../variants";

export type { LightBeamPosition, LightBeamSpeed, LightBeamTone, LightBeamVariant };

export interface LightBeamProps {
	/** Surface finish: `smooth`, `grain` or `dots`. */
	variant?: LightBeamVariant;
	tone?: LightBeamTone;
	speed?: LightBeamSpeed;
	position?: LightBeamPosition;
	/** Light strength, 0 to 2. */
	intensity?: number;
	/** The light splits into a spectrum across the beam. */
	prism?: boolean;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive?: boolean;
	className?: string;
	children?: ReactNode;
}

/** Light pinched between two curves into a thin line, drawn in WebGL. */
export function LightBeam({
	variant = "smooth",
	tone = "ice",
	speed = "normal",
	position = "absolute",
	intensity = 1,
	prism = false,
	interactive = true,
	className,
	children,
}: LightBeamProps) {
	const colors = LIGHT_BEAM_TONES[tone];
	const { root, canvas, webgl } = useCanvasEngine(
		mountLightBeam,
		{
			colors,
			speed: GRADIENT_FIELD_SPEED[speed],
			intensity,
			finish: GRADIENT_FIELD_FINISH[variant],
			flag: prism ? 1 : 0,
			interactive,
		},
		[tone, speed, intensity, variant, prism, interactive],
	);
	const s = lightBeam({ variant, tone, speed, position, webgl });
	const fallback: CSSProperties & Record<`--${string}`, string> = {
		"--field-a": colors[2] ?? "",
		"--field-b": colors[3] ?? "",
	};

	return (
		<div
			ref={root}
			data-slot="light-beam"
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
