<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { mountRidgelines, type RidgelinesOptions } from "../ridges";
import {
	RIDGELINES_SPEED,
	RIDGELINES_TOKEN,
	type RidgelinesPosition,
	type RidgelinesSpeed,
	type RidgelinesTone,
	ridgelines,
} from "../variants";

let {
	tone = "primary",
	speed = "normal",
	position,
	rows = 30,
	children,
	class: className,
}: {
	/** Which theme token the lines take. */
	tone?: RidgelinesTone;
	/** How fast the ridges roll. */
	speed?: RidgelinesSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: RidgelinesPosition;
	/** How many ridges stack down the field. */
	rows?: number;
	/** Centred above the ridges, over a soft clearing. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: RidgelinesOptions = $derived({
	token: RIDGELINES_TOKEN[tone],
	speed: RIDGELINES_SPEED[speed],
	rows,
});
canvasEngine(
	mountRidgelines,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(ridgelines({ tone, speed, position }));
</script>

<div bind:this={root} data-slot="ridgelines" class={cn(s.root(), className)}>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div aria-hidden="true" class={s.veil()}></div>
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
