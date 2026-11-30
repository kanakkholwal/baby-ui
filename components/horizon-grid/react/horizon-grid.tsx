"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { type HorizonGridOptions, mountHorizonGrid } from "../grid";
import {
	HORIZON_GRID_COLOR,
	HORIZON_GRID_SPEED,
	type HorizonGridPosition,
	type HorizonGridSpeed,
	type HorizonGridTone,
	horizonGrid,
} from "../variants";

export type { HorizonGridPosition, HorizonGridSpeed, HorizonGridTone };

export interface HorizonGridProps {
	/** Which theme token the grid and glow take. */
	tone?: HorizonGridTone;
	/** How fast the grid rolls towards the viewer. */
	speed?: HorizonGridSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: HorizonGridPosition;
	/** Horizon height from the top, 0.2 to 0.8 of the field. */
	horizon?: number;
	/** Centred in the sky above the horizon. */
	children?: ReactNode;
	className?: string;
}

/** A perspective grid rolling towards the viewer under a glowing horizon, drawn in WebGL. */
export function HorizonGrid({
	tone = "primary",
	speed = "normal",
	position,
	horizon = 0.44,
	children,
	className,
}: HorizonGridProps) {
	const options: HorizonGridOptions = {
		color: HORIZON_GRID_COLOR[tone],
		speed: HORIZON_GRID_SPEED[speed],
		horizon,
	};
	const { root, canvas, webgl } = useCanvasEngine(mountHorizonGrid, options, [
		tone,
		speed,
		horizon,
	]);
	const s = horizonGrid({ tone, speed, position, webgl });
	const style = { "--horizon-grid-horizon": horizon } as CSSProperties;

	return (
		<div
			ref={root}
			data-slot="horizon-grid"
			className={cn(s.root(), className)}
			style={style}
		>
			<canvas ref={canvas} aria-hidden className={s.canvas()} />
			{children ? <div className={s.content()}>{children}</div> : null}
		</div>
	);
}
