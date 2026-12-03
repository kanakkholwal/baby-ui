"use client";

import {
	type ComponentProps,
	type CSSProperties,
	createContext,
	useContext,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { cn } from "../../lib/cn";
import { blurId, type RimLightBox, rimLightBlurs, rimLightLayers } from "../geometry";
import {
	RIM_LIGHT_STOPS,
	type RimLightBeamTone,
	type RimLightBeamVariant,
	type RimLightVariant,
	rimLight,
	rimLightBeam,
} from "../variants";

export type { RimLightBeamTone, RimLightBeamVariant, RimLightVariant };

type Ctx = { box: RimLightBox; rx: number; corner: number; active: boolean };

const RimLightCtx = createContext<Ctx | null>(null);

function useRimLight() {
	const ctx = useContext(RimLightCtx);
	if (!ctx) throw new Error("RimLight parts must be used inside <RimLight>");
	return ctx;
}

/** A light band orbiting the rim of whatever it wraps; flip `active` while work runs. */
export function RimLight({
	active = true,
	radius,
	variant = "surface",
	className,
	style,
	children,
	...props
}: ComponentProps<"div"> & {
	/** Show the light; it fades in and out. */
	active?: boolean;
	/** Corner radius in px. Defaults to a full pill. */
	radius?: number;
	variant?: RimLightVariant;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [box, setBox] = useState<RimLightBox>({ w: 640, h: 52 });

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new ResizeObserver(() =>
			setBox({ w: Math.max(1, el.clientWidth), h: Math.max(1, el.clientHeight) }),
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	const s = rimLight({ variant });
	const corner = radius ?? 9999;
	return (
		<RimLightCtx.Provider value={{ box, rx: radius ?? box.h / 2, corner, active }}>
			<div
				ref={ref}
				data-slot="rim-light"
				data-active={active}
				aria-busy={active || undefined}
				className={cn(s.root(), className)}
				style={{ borderRadius: corner, ...style }}
				{...props}
			>
				<span aria-hidden className={s.surface()} style={{ borderRadius: corner }} />
				{children}
			</div>
		</RimLightCtx.Provider>
	);
}

/** One band of light; stack several with `offset` so a thin beam leads a wider bloom. */
export function RimLightBeam({
	variant = "line",
	tone = "iridescent",
	colors,
	speed = 4.5,
	intensity = 0.7,
	arc = 120,
	line = 2.5,
	bloom = 16,
	bloomStrength = 0.3,
	taper = 0,
	offset = 0,
	reverse = false,
	blend,
	className,
	style,
	...props
}: Omit<ComponentProps<"span">, "children"> & {
	variant?: RimLightBeamVariant;
	tone?: RimLightBeamTone;
	/** Four CSS colours, left to right; overrides `tone`. */
	colors?: [string, string, string, string];
	/** Seconds per lap. */
	speed?: number;
	/** Overall light opacity, 0 to 1. */
	intensity?: number;
	/** Share of the perimeter the band covers, in degrees of 360. */
	arc?: number;
	/** Crisp line width in px; the tight glow scales with it. */
	line?: number;
	/** How far the bloom bleeds inward from the rim, in px. */
	bloom?: number;
	bloomStrength?: number;
	/** Fraction of the band that fades at each end, 0 to 1. */
	taper?: number;
	/** Moves the band forward by this fraction of the lap, 0 to 1. */
	offset?: number;
	reverse?: boolean;
	blend?: CSSProperties["mixBlendMode"];
}) {
	const ctx = useRimLight();
	const id = `rim-light-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
	const s = rimLightBeam({ variant, tone });
	const layers = rimLightLayers({
		box: ctx.box,
		rx: ctx.rx,
		speed,
		arc,
		line,
		bloom,
		bloomStrength,
		bloomOnly: variant === "bloom",
		taper,
		offset,
		reverse,
	});
	const palette = colors
		? Object.fromEntries(colors.map((c, i) => [`--rim-light-${i + 1}`, c]))
		: {};

	return (
		<span
			aria-hidden
			data-slot="rim-light-beam"
			data-active={ctx.active}
			className={cn(s.clip(), className)}
			style={{ borderRadius: ctx.corner, mixBlendMode: blend, ...palette, ...style }}
			{...props}
		>
			<svg
				aria-hidden
				className={s.svg()}
				viewBox={`0 0 ${ctx.box.w} ${ctx.box.h}`}
				preserveAspectRatio="none"
				style={
					{
						opacity: intensity,
						"--rim-light-speed": `${speed}s`,
						"--rim-light-direction": reverse ? "reverse" : "normal",
					} as CSSProperties
				}
			>
				<defs>
					<linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
						{RIM_LIGHT_STOPS.map((stop) => (
							<stop
								key={stop.offset}
								offset={stop.offset}
								style={{ stopColor: stop.color }}
							/>
						))}
					</linearGradient>
					{rimLightBlurs(line, taper).map((blur) => (
						<filter
							key={blur}
							id={blurId(id, blur)}
							x="-50%"
							y="-50%"
							width="200%"
							height="200%"
						>
							<feGaussianBlur stdDeviation={blur} />
						</filter>
					))}
				</defs>
				{layers.map((layer) => (
					<rect
						key={layer.key}
						width={ctx.box.w}
						height={ctx.box.h}
						rx={ctx.rx}
						pathLength={100}
						stroke={`url(#${id})`}
						strokeWidth={layer.width}
						strokeDasharray={layer.dash}
						// SVG filter, not CSS: WebKit ignores CSS filters on individual SVG elements.
						filter={`url(#${blurId(id, layer.blur)})`}
						className={s.layer()}
						style={{ opacity: layer.opacity, animationDelay: layer.delay }}
					/>
				))}
			</svg>
		</span>
	);
}

/** The wrapped content, stacked above the light. */
export function RimLightContent({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="rim-light-content"
			className={cn(rimLight().content(), className)}
			{...props}
		/>
	);
}
