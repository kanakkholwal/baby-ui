"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCanvasEngine } from "../../lib/react/use-canvas-engine";
import { type DappledLightOptions, mountDappledLight } from "../dapple";
import {
	DAPPLED_LIGHT_COLOR,
	DAPPLED_LIGHT_SPEED,
	type DappledLightPosition,
	type DappledLightSpeed,
	type DappledLightTone,
	dappledLight,
} from "../variants";

export type { DappledLightPosition, DappledLightSpeed, DappledLightTone };

export interface DappledLightProps {
	/** Which theme token colours the light. */
	tone?: DappledLightTone;
	/** How fast the leaves sway. */
	speed?: DappledLightSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: DappledLightPosition;
	/** Centred over the light in white. */
	children?: ReactNode;
	className?: string;
}

/** Sunlight falling through swaying leaves onto a shaded floor, drawn in WebGL. */
export function DappledLight({
	tone = "mint",
	speed = "normal",
	position,
	children,
	className,
}: DappledLightProps) {
	const options: DappledLightOptions = {
		color: DAPPLED_LIGHT_COLOR[tone],
		speed: DAPPLED_LIGHT_SPEED[speed],
	};
	const { root, canvas, webgl } = useCanvasEngine(mountDappledLight, options, [
		tone,
		speed,
	]);
	const s = dappledLight({ tone, speed, position, webgl });

	return (
		<div ref={root} data-slot="dappled-light" className={cn(s.root(), className)}>
			<canvas ref={canvas} aria-hidden className={s.canvas()} />
			{children ? <div className={s.content()}>{children}</div> : null}
		</div>
	);
}
