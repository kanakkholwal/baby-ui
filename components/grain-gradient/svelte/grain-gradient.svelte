<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import {
	type GrainGradientPosition,
	type GrainGradientTone,
	type GrainGradientVariant,
	grainGradient,
	grainTexture,
} from "../variants";
import GrainGradientCloud from "./grain-gradient-cloud.svelte";

let {
	variant = "breathe",
	tone = "spectrum",
	position,
	angle = 0,
	grain = 0.35,
	grainSize = 1,
	duration = 12,
	children,
	class: className,
}: {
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
	children?: Snippet;
	class?: string;
} = $props();

const s = $derived(grainGradient({ variant, tone, position }));
const texture = $derived(grainTexture(grainSize));
</script>

<div
	data-slot="grain-gradient"
	class={cn(s.root(), className)}
	style="--grain-gradient-angle: {angle}deg; --grain-gradient-duration: {duration}s"
>
	<div aria-hidden="true" class={s.scene()}>
		<div class={s.glow()}></div>
		<div class={s.shadow()}></div>
	</div>
	{#if variant === "cloud"}
		<GrainGradientCloud {tone} {angle} {duration} />
	{/if}
	<div
		aria-hidden="true"
		class={s.grain()}
		style:opacity={grain}
		style:background-image={texture}
	></div>
	{#if children}
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
