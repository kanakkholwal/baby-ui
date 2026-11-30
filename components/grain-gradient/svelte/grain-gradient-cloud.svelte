<script lang="ts">
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { type GrainCloudOptions, mountGrainCloud } from "../cloud";
import { GRAIN_GRADIENT_CLOUD, type GrainGradientTone, grainGradient } from "../variants";

let {
	tone,
	angle,
	duration,
}: {
	tone: GrainGradientTone;
	angle: number;
	duration: number;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: GrainCloudOptions = $derived({
	colors: GRAIN_GRADIENT_CLOUD[tone],
	speed: 12 / Math.max(1, duration),
	angle,
});
const gl = canvasEngine(
	mountGrainCloud,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(grainGradient({ webgl: gl.webgl }));
</script>

<div bind:this={root} aria-hidden="true" class={s.cloud()}>
	<canvas bind:this={canvas} class={s.canvas()}></canvas>
</div>
