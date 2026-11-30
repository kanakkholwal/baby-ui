<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { type HalftoneFieldOptions, mountHalftoneField } from "../halftone";
import {
	HALFTONE_FIELD_CELLS,
	HALFTONE_FIELD_COLOR,
	HALFTONE_FIELD_MODE,
	HALFTONE_FIELD_SPEED,
	type HalftoneFieldPosition,
	type HalftoneFieldSpeed,
	type HalftoneFieldTone,
	type HalftoneFieldVariant,
	halftoneField,
} from "../variants";

let {
	variant = "ripple",
	tone = "primary",
	speed = "normal",
	position,
	cells,
	children,
	class: className,
}: {
	/** `ripple` is two interfering waves; `drift` a rotated print screen; `dither` Bayer cells. */
	variant?: HalftoneFieldVariant;
	/** Which theme token the ink takes. */
	tone?: HalftoneFieldTone;
	/** How fast the field moves. */
	speed?: HalftoneFieldSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: HalftoneFieldPosition;
	/** Cells across the height, 8 to 240. Defaults per variant. */
	cells?: number;
	/** Centred above the field, over a soft clearing. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: HalftoneFieldOptions = $derived({
	color: HALFTONE_FIELD_COLOR[tone],
	speed: HALFTONE_FIELD_SPEED[speed],
	mode: HALFTONE_FIELD_MODE[variant],
	cells: cells ?? HALFTONE_FIELD_CELLS[variant],
});
const gl = canvasEngine(
	mountHalftoneField,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(halftoneField({ variant, tone, speed, position, webgl: gl.webgl }));
</script>

<div
	bind:this={root}
	data-slot="halftone-field"
	data-variant={variant}
	class={cn(s.root(), className)}
>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div aria-hidden="true" class={s.veil()}></div>
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
