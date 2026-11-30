<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { type HorizonGridOptions, mountHorizonGrid } from "../grid";
import {
	HORIZON_GRID_COLOR,
	HORIZON_GRID_SPEED,
	type HorizonGridPosition,
	type HorizonGridSpeed,
	type HorizonGridTone,
	horizonGrid,
} from "../variants";

let {
	tone = "primary",
	speed = "normal",
	position,
	horizon = 0.44,
	children,
	class: className,
}: {
	/** Which theme token the grid and glow take. */
	tone?: HorizonGridTone;
	/** How fast the grid rolls towards the viewer. */
	speed?: HorizonGridSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: HorizonGridPosition;
	/** Horizon height from the top, 0.2 to 0.8 of the field. */
	horizon?: number;
	/** Centred in the sky above the horizon. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: HorizonGridOptions = $derived({
	color: HORIZON_GRID_COLOR[tone],
	speed: HORIZON_GRID_SPEED[speed],
	horizon,
});
const gl = canvasEngine(
	mountHorizonGrid,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(horizonGrid({ tone, speed, position, webgl: gl.webgl }));
</script>

<div
	bind:this={root}
	data-slot="horizon-grid"
	class={cn(s.root(), className)}
	style="--horizon-grid-horizon: {horizon}"
>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
