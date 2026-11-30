"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import {
	WIND_LINES_COLOR,
	WIND_LINES_SPEED,
	type WindLinesPosition,
	type WindLinesSpeed,
	type WindLinesTone,
	windLines,
} from "../variants";
import { mountWindLines, type WindLinesOptions } from "../wind";

export type { WindLinesPosition, WindLinesSpeed, WindLinesTone };

export interface WindLinesProps {
	/** Which theme token the lines take. */
	tone?: WindLinesTone;
	/** How fast the gusts travel. */
	speed?: WindLinesSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: WindLinesPosition;
	/** Streamlines across the height, 4 to 48. */
	lanes?: number;
	/** Centred above the lines, over a soft clearing. */
	children?: ReactNode;
	className?: string;
}

/** Bending streamlines that brighten where gusts pass along them, drawn in WebGL. */
export function WindLines({
	tone = "primary",
	speed = "normal",
	position,
	lanes = 15,
	children,
	className,
}: WindLinesProps) {
	const options: WindLinesOptions = {
		color: WIND_LINES_COLOR[tone],
		speed: WIND_LINES_SPEED[speed],
		lanes,
	};
	const { root, canvas, webgl } = useCanvasEngine(mountWindLines, options, [
		tone,
		speed,
		lanes,
	]);
	const s = windLines({ tone, speed, position, webgl });

	return (
		<div ref={root} data-slot="wind-lines" className={cn(s.root(), className)}>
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
