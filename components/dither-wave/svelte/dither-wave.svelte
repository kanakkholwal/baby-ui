<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import {
	DITHER_WAVE_PATHS,
	type DitherWavePosition,
	type DitherWaveSpeed,
	type DitherWaveTone,
	ditherWave,
} from "../variants";

let {
	tone = "primary",
	speed = "normal",
	position,
	children,
	class: className,
}: {
	/** Which theme token colours the sea. */
	tone?: DitherWaveTone;
	/** How fast the tide rises and falls. */
	speed?: DitherWaveSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: DitherWavePosition;
	/** Rendered above the sea. */
	children?: Snippet;
	class?: string;
} = $props();

const s = $derived(ditherWave({ tone, speed, position }));
const uid = $props.id();
const id = `dither-wave-${uid}`;
const masks = [
	{ name: "sea-mask", crest: DITHER_WAVE_PATHS.sea },
	{ name: "foam-mask", crest: DITHER_WAVE_PATHS.foam },
];
</script>

<div data-slot="dither-wave" class={cn(s.root(), className)}>
	<svg
		aria-hidden="true"
		class={s.art()}
		viewBox="0 0 1280 620"
		preserveAspectRatio="xMidYMin slice"
		fill="none"
	>
		<defs>
			<linearGradient id="{id}-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
				<stop class={s.deep()} offset="0" />
				<stop class={s.mid()} offset=".55" />
				<stop class={s.pale()} offset="1" />
			</linearGradient>
			<pattern id="{id}-dots" width="5" height="5" patternUnits="userSpaceOnUse">
				<rect width="3.6" height="3.6" fill="#fff" />
			</pattern>
			<filter
				id="{id}-dither"
				x="-10%"
				y="-20%"
				width="120%"
				height="160%"
				color-interpolation-filters="sRGB"
			>
				<feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
				<feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
				<feColorMatrix
					in="noise"
					type="matrix"
					values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35"
					result="grain"
				/>
				<feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
				<feComponentTransfer in="sum">
					<feFuncA type="linear" slope="60" intercept="0" />
				</feComponentTransfer>
			</filter>
			<filter id="{id}-soft" x="-10%" y="-20%" width="120%" height="160%">
				<feGaussianBlur stdDeviation="22" />
			</filter>
			<mask id="{id}-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
				<rect width="1280" height="520" fill="url(#{id}-dots)" />
			</mask>
			{#each masks as mask (mask.name)}
				<mask
					id="{id}-{mask.name}"
					maskUnits="userSpaceOnUse"
					x="0"
					y="0"
					width="1280"
					height="520"
					style="mask-type: alpha"
				>
					<g mask="url(#{id}-grid)">
						<path filter="url(#{id}-dither)" fill="#fff" d={mask.crest} />
					</g>
				</mask>
			{/each}
		</defs>
		<rect class={s.sky()} width="1280" height="200" />
		<g transform="translate(0 100)">
			<rect class={s.foam()} width="1280" height="520" mask="url(#{id}-foam-mask)" />
			<rect
				class={s.tide()}
				width="1280"
				height="520"
				fill="url(#{id}-sea)"
				mask="url(#{id}-sea-mask)"
			/>
			<path class={s.tide()} filter="url(#{id}-soft)" fill="url(#{id}-sea)" d={DITHER_WAVE_PATHS.solid} />
		</g>
	</svg>
	{#if children}
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
