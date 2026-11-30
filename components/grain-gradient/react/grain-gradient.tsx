"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { type GrainCloudOptions, mountGrainCloud } from "../cloud";
import {
	GRAIN_GRADIENT_CLOUD,
	type GrainGradientPosition,
	type GrainGradientTone,
	type GrainGradientVariant,
	grainGradient,
	grainTexture,
} from "../variants";

export type { GrainGradientPosition, GrainGradientTone, GrainGradientVariant };

export interface GrainGradientProps {
	/** `breathe` is a CSS glow and shadow edge; `cloud` a WebGL domain-warped cloud. */
	variant?: GrainGradientVariant;
	tone?: GrainGradientTone;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: GrainGradientPosition;
	/** Composition rotation in degrees. */
	angle?: number;
	/** Grain strength, 0 to 1. */
	grain?: number;
	/** Grain coarseness, 0.5 to 4. */
	grainSize?: number;
	/** Seconds for one breath, or for the cloud to drift one step. */
	duration?: number;
	/** Rendered above the gradient. */
	children?: ReactNode;
	className?: string;
}

function GrainCloud({
	tone,
	angle,
	duration,
}: {
	tone: GrainGradientTone;
	angle: number;
	duration: number;
}) {
	const options: GrainCloudOptions = {
		colors: GRAIN_GRADIENT_CLOUD[tone],
		speed: 12 / Math.max(1, duration),
		angle,
	};
	const { root, canvas, webgl } = useCanvasEngine(mountGrainCloud, options, [
		tone,
		angle,
		duration,
	]);
	const s = grainGradient({ webgl });
	return (
		<div ref={root} aria-hidden className={s.cloud()}>
			<canvas ref={canvas} className={s.canvas()} />
		</div>
	);
}

/** A full-bleed glow that breathes, or a drifting cloud, under a static film grain. */
export function GrainGradient({
	variant = "breathe",
	tone = "spectrum",
	position,
	angle = 0,
	grain = 0.35,
	grainSize = 1,
	duration = 12,
	children,
	className,
}: GrainGradientProps) {
	const s = grainGradient({ variant, tone, position });
	const style = {
		"--grain-gradient-angle": `${angle}deg`,
		"--grain-gradient-duration": `${duration}s`,
	} as CSSProperties;
	return (
		<div data-slot="grain-gradient" className={cn(s.root(), className)} style={style}>
			<div aria-hidden className={s.scene()}>
				<div className={s.glow()} />
				<div className={s.shadow()} />
			</div>
			{variant === "cloud" ? (
				<GrainCloud tone={tone} angle={angle} duration={duration} />
			) : null}
			<div
				aria-hidden
				className={s.grain()}
				style={{ opacity: grain, backgroundImage: grainTexture(grainSize) }}
			/>
			{children ? <div className={s.content()}>{children}</div> : null}
		</div>
	);
}
