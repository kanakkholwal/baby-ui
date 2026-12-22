<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { stepDirection } from "../track";
import { getCarousel } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();
const ctx = getCarousel();
let seen = ctx.index;
let direction = $state<ReturnType<typeof stepDirection>>("none");
$effect.pre(() => {
	const next = ctx.index;
	if (next === seen) return;
	direction = stepDirection(seen, next, ctx.count, ctx.loop);
	seen = next;
});
</script>

<!-- Copy for the active slide; swaps with a short blur from the side the track moved toward. -->
<div {...rest} data-slot="carousel-caption" aria-live="polite" class={cn(ctx.s.caption(), classProp)}>
	{#key ctx.index}
		<div data-direction={direction} class={ctx.s.captionSwap()}>{@render children?.()}</div>
	{/key}
</div>
