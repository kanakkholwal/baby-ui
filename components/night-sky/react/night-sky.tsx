"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { mountNightSky, type NightSkyOptions } from "../sky";
import {
	NIGHT_SKY_COLOR,
	NIGHT_SKY_MODE,
	NIGHT_SKY_SPEED,
	type NightSkyPosition,
	type NightSkySpeed,
	type NightSkyTone,
	type NightSkyVariant,
	nightSky,
} from "../variants";

export type { NightSkyPosition, NightSkySpeed, NightSkyTone, NightSkyVariant };

export interface NightSkyProps {
	/** `stars` is a twinkling field with meteors; `eclipse` a rim of light rising from below. */
	variant?: NightSkyVariant;
	/** Which theme token tints the glow. */
	tone?: NightSkyTone;
	/** How fast the sky moves. */
	speed?: NightSkySpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: NightSkyPosition;
	/** Centred over the sky in white. */
	children?: ReactNode;
	className?: string;
}

/** A dark sky of twinkling stars and meteors, or a glowing eclipse rim, drawn in WebGL. */
export function NightSky({
	variant = "stars",
	tone = "primary",
	speed = "normal",
	position,
	children,
	className,
}: NightSkyProps) {
	const options: NightSkyOptions = {
		color: NIGHT_SKY_COLOR[tone],
		speed: NIGHT_SKY_SPEED[speed],
		mode: NIGHT_SKY_MODE[variant],
	};
	const { root, canvas, webgl } = useCanvasEngine(mountNightSky, options, [
		variant,
		tone,
		speed,
	]);
	const s = nightSky({ variant, tone, speed, position, webgl });

	return (
		<div
			ref={root}
			data-slot="night-sky"
			data-variant={variant}
			className={cn(s.root(), className)}
		>
			<canvas ref={canvas} aria-hidden className={s.canvas()} />
			{children ? <div className={s.content()}>{children}</div> : null}
		</div>
	);
}
