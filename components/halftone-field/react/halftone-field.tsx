"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { type HalftoneFieldOptions, mountHalftoneField } from "../halftone";
import {
	HALFTONE_FIELD_CELLS,
	HALFTONE_FIELD_COLOR,
	HALFTONE_FIELD_MODE,
	HALFTONE_FIELD_SPEED,
	type HalftoneFieldPosition,
	type HalftoneFieldSpeed,
	type HalftoneFieldTone,
	type HalftoneFieldVariant,
	halftoneField,
} from "../variants";

export type {
	HalftoneFieldPosition,
	HalftoneFieldSpeed,
	HalftoneFieldTone,
	HalftoneFieldVariant,
};

export interface HalftoneFieldProps {
	/** `ripple` is two interfering waves; `drift` a rotated print screen; `dither` Bayer cells. */
	variant?: HalftoneFieldVariant;
	/** Which theme token the ink takes. */
	tone?: HalftoneFieldTone;
	/** How fast the field moves. */
	speed?: HalftoneFieldSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: HalftoneFieldPosition;
	/** Cells across the height, 8 to 240. Defaults per variant. */
	cells?: number;
	/** Centred above the field, over a soft clearing. */
	children?: ReactNode;
	className?: string;
}

/** A grid of ink dots or cells whose size follows a moving field, drawn in WebGL. */
export function HalftoneField({
	variant = "ripple",
	tone = "primary",
	speed = "normal",
	position,
	cells,
	children,
	className,
}: HalftoneFieldProps) {
	const options: HalftoneFieldOptions = {
		color: HALFTONE_FIELD_COLOR[tone],
		speed: HALFTONE_FIELD_SPEED[speed],
		mode: HALFTONE_FIELD_MODE[variant],
		cells: cells ?? HALFTONE_FIELD_CELLS[variant],
	};
	const { root, canvas, webgl } = useCanvasEngine(mountHalftoneField, options, [
		variant,
		tone,
		speed,
		cells,
	]);
	const s = halftoneField({ variant, tone, speed, position, webgl });

	return (
		<div
			ref={root}
			data-slot="halftone-field"
			data-variant={variant}
			className={cn(s.root(), className)}
		>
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
