"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { mountRidgelines, type RidgelinesOptions } from "../ridges";
import {
	RIDGELINES_SPEED,
	RIDGELINES_TOKEN,
	type RidgelinesPosition,
	type RidgelinesSpeed,
	type RidgelinesTone,
	ridgelines,
} from "../variants";

export type { RidgelinesPosition, RidgelinesSpeed, RidgelinesTone };

export interface RidgelinesProps {
	/** Which theme token the lines take. */
	tone?: RidgelinesTone;
	/** How fast the ridges roll. */
	speed?: RidgelinesSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: RidgelinesPosition;
	/** How many ridges stack down the field. */
	rows?: number;
	/** Centred above the ridges, over a soft clearing. */
	children?: ReactNode;
	className?: string;
}

/** Stacked, rolling ridgelines where nearer ridges hide the ones behind, drawn on a canvas. */
export function Ridgelines({
	tone = "primary",
	speed = "normal",
	position,
	rows = 30,
	children,
	className,
}: RidgelinesProps) {
	const options: RidgelinesOptions = {
		token: RIDGELINES_TOKEN[tone],
		speed: RIDGELINES_SPEED[speed],
		rows,
	};
	const { root, canvas } = useCanvasEngine(mountRidgelines, options, [tone, speed, rows]);
	const s = ridgelines({ tone, speed, position });

	return (
		<div ref={root} data-slot="ridgelines" className={cn(s.root(), className)}>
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
