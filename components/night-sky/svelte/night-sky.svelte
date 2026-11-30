<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { mountNightSky, type NightSkyOptions } from "../sky";
import {
	NIGHT_SKY_COLOR,
	NIGHT_SKY_MODE,
	NIGHT_SKY_SPEED,
	type NightSkyPosition,
	type NightSkySpeed,
	type NightSkyTone,
	type NightSkyVariant,
	nightSky,
} from "../variants";

let {
	variant = "stars",
	tone = "primary",
	speed = "normal",
	position,
	children,
	class: className,
}: {
	/** `stars` is a twinkling field with meteors; `eclipse` a rim of light rising from below. */
	variant?: NightSkyVariant;
	/** Which theme token tints the glow. */
	tone?: NightSkyTone;
	/** How fast the sky moves. */
	speed?: NightSkySpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: NightSkyPosition;
	/** Centred over the sky in white. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: NightSkyOptions = $derived({
	color: NIGHT_SKY_COLOR[tone],
	speed: NIGHT_SKY_SPEED[speed],
	mode: NIGHT_SKY_MODE[variant],
});
const gl = canvasEngine(
	mountNightSky,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(nightSky({ variant, tone, speed, position, webgl: gl.webgl }));
</script>

<div bind:this={root} data-slot="night-sky" data-variant={variant} class={cn(s.root(), className)}>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
