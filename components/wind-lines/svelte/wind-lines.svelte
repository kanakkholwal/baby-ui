<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import {
	WIND_LINES_COLOR,
	WIND_LINES_SPEED,
	type WindLinesPosition,
	type WindLinesSpeed,
	type WindLinesTone,
	windLines,
} from "../variants";
import { mountWindLines, type WindLinesOptions } from "../wind";

let {
	tone = "primary",
	speed = "normal",
	position,
	lanes = 15,
	children,
	class: className,
}: {
	/** Which theme token the lines take. */
	tone?: WindLinesTone;
	/** How fast the gusts travel. */
	speed?: WindLinesSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: WindLinesPosition;
	/** Streamlines across the height, 4 to 48. */
	lanes?: number;
	/** Centred above the lines, over a soft clearing. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: WindLinesOptions = $derived({
	color: WIND_LINES_COLOR[tone],
	speed: WIND_LINES_SPEED[speed],
	lanes,
});
const gl = canvasEngine(
	mountWindLines,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(windLines({ tone, speed, position, webgl: gl.webgl }));
</script>

<div bind:this={root} data-slot="wind-lines" class={cn(s.root(), className)}>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div aria-hidden="true" class={s.veil()}></div>
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
