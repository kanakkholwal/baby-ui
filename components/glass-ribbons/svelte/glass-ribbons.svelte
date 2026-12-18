<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import {
	GRADIENT_FIELD_FINISH,
	GRADIENT_FIELD_SPEED,
	type GradientFieldOptions,
} from "../../lib/gradient-field";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { mountGlassRibbons } from "../ribbons";
import {
	GLASS_RIBBONS_TONES,
	type GlassRibbonsPosition,
	type GlassRibbonsSpeed,
	type GlassRibbonsTone,
	type GlassRibbonsVariant,
	glassRibbons,
} from "../variants";

let {
	variant = "smooth",
	tone = "aurora",
	speed = "normal",
	position = "absolute",
	intensity = 1,
	interactive = true,
	class: classProp,
	children,
}: {
	/** Surface finish: `smooth`, `grain` or `dots`. */
	variant?: GlassRibbonsVariant;
	tone?: GlassRibbonsTone;
	speed?: GlassRibbonsSpeed;
	position?: GlassRibbonsPosition;
	/** Light strength, 0 to 2. */
	intensity?: number;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive?: boolean;
	class?: string;
	children?: Snippet;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const colors = $derived(GLASS_RIBBONS_TONES[tone]);
const options: GradientFieldOptions = $derived({
	colors,
	speed: GRADIENT_FIELD_SPEED[speed],
	intensity,
	finish: GRADIENT_FIELD_FINISH[variant],
	flag: 0,
	interactive,
});
const gl = canvasEngine(
	mountGlassRibbons,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(glassRibbons({ variant, tone, speed, position, webgl: gl.webgl }));
</script>

<div
	bind:this={root}
	data-slot="glass-ribbons"
	data-variant={variant}
	style:--field-a={colors[2]}
	style:--field-b={colors[3]}
	class={cn(s.root(), classProp)}
>
	<div aria-hidden="true" class={s.fallback()}></div>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
