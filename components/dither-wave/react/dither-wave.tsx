import { type ReactNode, useId } from "react";
import { cn } from "../../lib/cn";
import {
	DITHER_WAVE_PATHS,
	type DitherWavePosition,
	type DitherWaveSpeed,
	type DitherWaveTone,
	ditherWave,
} from "../variants";

export type { DitherWavePosition, DitherWaveSpeed, DitherWaveTone };

export interface DitherWaveProps {
	/** Which theme token colours the sea. */
	tone?: DitherWaveTone;
	/** How fast the tide rises and falls. */
	speed?: DitherWaveSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: DitherWavePosition;
	/** Rendered above the sea. */
	children?: ReactNode;
	className?: string;
}

/** A token-coloured sea pouring from the top edge, its crest broken into a dithered dot fringe. */
export function DitherWave({
	tone = "primary",
	speed = "normal",
	position,
	children,
	className,
}: DitherWaveProps) {
	const s = ditherWave({ tone, speed, position });
	// useId returns colons and guillemets; url(#...) references want a plain name.
	const id = `dither-wave-${useId().replace(/[^\w-]/g, "")}`;
	const mask = (crest: string, name: string) => (
		<mask
			id={`${id}-${name}`}
			maskUnits="userSpaceOnUse"
			x="0"
			y="0"
			width="1280"
			height="520"
			style={{ maskType: "alpha" }}
		>
			<g mask={`url(#${id}-grid)`}>
				<path filter={`url(#${id}-dither)`} fill="#fff" d={crest} />
			</g>
		</mask>
	);

	return (
		<div data-slot="dither-wave" className={cn(s.root(), className)}>
			<svg
				aria-hidden
				className={s.art()}
				viewBox="0 0 1280 620"
				preserveAspectRatio="xMidYMin slice"
				fill="none"
			>
				<defs>
					<linearGradient
						id={`${id}-sea`}
						x1="0"
						y1="0"
						x2="0"
						y2="600"
						gradientUnits="userSpaceOnUse"
					>
						<stop className={s.deep()} offset="0" />
						<stop className={s.mid()} offset=".55" />
						<stop className={s.pale()} offset="1" />
					</linearGradient>
					<pattern id={`${id}-dots`} width="5" height="5" patternUnits="userSpaceOnUse">
						<rect width="3.6" height="3.6" fill="#fff" />
					</pattern>
					<filter
						id={`${id}-dither`}
						x="-10%"
						y="-20%"
						width="120%"
						height="160%"
						colorInterpolationFilters="sRGB"
					>
						<feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.21"
							numOctaves="1"
							seed="11"
							result="noise"
						/>
						<feColorMatrix
							in="noise"
							type="matrix"
							values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35"
							result="grain"
						/>
						<feComposite
							in="blur"
							in2="grain"
							operator="arithmetic"
							k1="0"
							k2="1"
							k3="1"
							k4="-1"
							result="sum"
						/>
						<feComponentTransfer in="sum">
							<feFuncA type="linear" slope="60" intercept="0" />
						</feComponentTransfer>
					</filter>
					<filter id={`${id}-soft`} x="-10%" y="-20%" width="120%" height="160%">
						<feGaussianBlur stdDeviation="22" />
					</filter>
					<mask
						id={`${id}-grid`}
						maskUnits="userSpaceOnUse"
						x="0"
						y="0"
						width="1280"
						height="520"
					>
						<rect width="1280" height="520" fill={`url(#${id}-dots)`} />
					</mask>
					{mask(DITHER_WAVE_PATHS.sea, "sea-mask")}
					{mask(DITHER_WAVE_PATHS.foam, "foam-mask")}
				</defs>
				<rect className={s.sky()} width="1280" height="200" />
				<g transform="translate(0 100)">
					<rect
						className={s.foam()}
						width="1280"
						height="520"
						mask={`url(#${id}-foam-mask)`}
					/>
					<rect
						className={s.tide()}
						width="1280"
						height="520"
						fill={`url(#${id}-sea)`}
						mask={`url(#${id}-sea-mask)`}
					/>
					<path
						className={s.tide()}
						filter={`url(#${id}-soft)`}
						fill={`url(#${id}-sea)`}
						d={DITHER_WAVE_PATHS.solid}
					/>
				</g>
			</svg>
			{children ? <div className={s.content()}>{children}</div> : null}
		</div>
	);
}
