<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { canvasEngine } from "../../lib/svelte/canvas-engine.svelte";
import { type DappledLightOptions, mountDappledLight } from "../dapple";
import {
	DAPPLED_LIGHT_COLOR,
	DAPPLED_LIGHT_SPEED,
	type DappledLightPosition,
	type DappledLightSpeed,
	type DappledLightTone,
	dappledLight,
} from "../variants";

let {
	tone = "mint",
	speed = "normal",
	position,
	children,
	class: className,
}: {
	/** Which theme token colours the light. */
	tone?: DappledLightTone;
	/** How fast the leaves sway. */
	speed?: DappledLightSpeed;
	/** `absolute` fills the nearest positioned parent; `fixed` fills the viewport. */
	position?: DappledLightPosition;
	/** Centred over the light in white. */
	children?: Snippet;
	class?: string;
} = $props();

let root: HTMLDivElement | undefined = $state();
let canvas: HTMLCanvasElement | undefined = $state();
const options: DappledLightOptions = $derived({
	color: DAPPLED_LIGHT_COLOR[tone],
	speed: DAPPLED_LIGHT_SPEED[speed],
});
const gl = canvasEngine(
	mountDappledLight,
	() => ({ root, canvas }),
	() => options,
);
const s = $derived(dappledLight({ tone, speed, position, webgl: gl.webgl }));
</script>

<div bind:this={root} data-slot="dappled-light" class={cn(s.root(), className)}>
	<canvas bind:this={canvas} aria-hidden="true" class={s.canvas()}></canvas>
	{#if children}
		<div class={s.content()}>{@render children()}</div>
	{/if}
</div>
