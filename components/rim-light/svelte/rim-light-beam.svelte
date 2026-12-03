<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { blurId, rimLightBlurs, rimLightLayers } from "../geometry";
import {
	RIM_LIGHT_STOPS,
	type RimLightBeamTone,
	type RimLightBeamVariant,
	rimLightBeam,
} from "../variants";
import { getRimLight } from "./context";

/** One band of light; stack several with `offset` so a thin beam leads a wider bloom. */
let {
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
	class: classProp,
	...rest
}: {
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
	blend?: string;
	class?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, "class" | "children"> = $props();

const ctx = getRimLight();
const uid = $props.id();
const id = `rim-light-${uid.replace(/[^a-zA-Z0-9]/g, "")}`;
const s = $derived(rimLightBeam({ variant, tone }));
const layers = $derived(
	rimLightLayers({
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
	}),
);
</script>

<span
	{...rest}
	aria-hidden="true"
	data-slot="rim-light-beam"
	data-active={ctx.active}
	class={cn(s.clip(), classProp)}
	style:border-radius="{ctx.corner}px"
	style:mix-blend-mode={blend}
	style:--rim-light-1={colors?.[0]}
	style:--rim-light-2={colors?.[1]}
	style:--rim-light-3={colors?.[2]}
	style:--rim-light-4={colors?.[3]}
>
	<svg
		class={s.svg()}
		viewBox="0 0 {ctx.box.w} {ctx.box.h}"
		preserveAspectRatio="none"
		style:opacity={intensity}
		style:--rim-light-speed="{speed}s"
		style:--rim-light-direction={reverse ? "reverse" : "normal"}
	>
		<defs>
			<linearGradient {id} x1="0" y1="0" x2="1" y2="0">
				{#each RIM_LIGHT_STOPS as stop (stop.offset)}
					<stop offset={stop.offset} style:stop-color={stop.color} />
				{/each}
			</linearGradient>
			{#each rimLightBlurs(line, taper) as blur (blur)}
				<filter id={blurId(id, blur)} x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation={blur} />
				</filter>
			{/each}
		</defs>
		<!-- SVG filter, not CSS: WebKit ignores CSS filters on individual SVG elements. -->
		{#each layers as layer (layer.key)}
			<rect
				width={ctx.box.w}
				height={ctx.box.h}
				rx={ctx.rx}
				pathLength="100"
				stroke="url(#{id})"
				stroke-width={layer.width}
				stroke-dasharray={layer.dash}
				filter="url(#{blurId(id, layer.blur)})"
				class={s.layer()}
				style:opacity={layer.opacity}
				style:animation-delay={layer.delay}
			/>
		{/each}
	</svg>
</span>
