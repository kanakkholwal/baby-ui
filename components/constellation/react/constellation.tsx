"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { type ConstellationOptions, mountConstellation } from "../links";
import {
	CONSTELLATION_SPEED,
	CONSTELLATION_TOKEN,
	type ConstellationPosition,
	type ConstellationSpeed,
	type ConstellationTone,
	constellation,
} from "../variants";

export type { ConstellationPosition, ConstellationSpeed, ConstellationTone };

export interface ConstellationProps {
	/** Which theme token the stars and links take. */
	tone?: ConstellationTone;
	/** How fast the stars drift. */
	speed?: ConstellationSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: ConstellationPosition;
	/** How many stars drift across the field. */
	count?: number;
	/** Longest link drawn between two stars, in CSS px. */
	reach?: number;
	/** Centred above the field, over a soft clearing. */
	children?: ReactNode;
	className?: string;
}

/** Drifting stars linked by hairlines that fade with distance, drawn on a canvas. */
export function Constellation({
	tone = "primary",
	speed = "normal",
	position,
	count = 64,
	reach = 170,
	children,
	className,
}: ConstellationProps) {
	const options: ConstellationOptions = {
		token: CONSTELLATION_TOKEN[tone],
		speed: CONSTELLATION_SPEED[speed],
		count,
		reach,
	};
	const { root, canvas } = useCanvasEngine(mountConstellation, options, [
		tone,
		speed,
		count,
		reach,
	]);
	const s = constellation({ tone, speed, position });

	return (
		<div ref={root} data-slot="constellation" className={cn(s.root(), className)}>
			<canvas ref={canvas} aria-hidden className={s.canvas()} />
			{children ? (
				<>
					<div aria-hidden className={s.veil()} />
					<div className={s.content()}>{children}</div>
				</>
			) : null}
		</div>
	);
}
