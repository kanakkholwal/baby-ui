<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { type ConstellationOptions, mountConstellation } from "../links";
import {
	CONSTELLATION_SPEED,
	CONSTELLATION_TOKEN,
	type ConstellationPosition,
	type ConstellationSpeed,
	type ConstellationTone,
	constellation,
} from "../variants";

let {
	tone = "primary",
	speed = "normal",
	position,
	count = 64,
	reach = 170,
	children,
	class: className,
}: {
	/** Which theme token the stars and links take. */
	tone?: ConstellationTone;
	/** How fast the stars drift. */
	speed?: ConstellationSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: ConstellationPosition;
	/** How many stars drift across the field. */
	count?: number;
	/** Longest link drawn between two stars, in CSS px. */
	reach?: number;
	/** Centred above the field, over a soft clearing. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: ConstellationOptions = $derived({
	token: CONSTELLATION_TOKEN[tone],
	speed: CONSTELLATION_SPEED[speed],
	count,
	reach,
});
canvasEngine(
	mountConstellation,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(constellation({ tone, speed, position }));
</script>

<div bind:this={root} data-slot="constellation" class={cn(s.root(), className)}>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div aria-hidden="true" class={s.veil()}></div>
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
