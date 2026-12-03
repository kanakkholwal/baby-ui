<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import type { RimLightBox } from "../geometry";
import { type RimLightVariant, rimLight } from "../variants";
import { setRimLight } from "./context";

/** A light band orbiting the rim of whatever it wraps; flip `active` while work runs. */
let {
	active = true,
	radius,
	variant = "surface",
	class: classProp,
	children,
	...rest
}: {
	/** Show the light; it fades in and out. */
	active?: boolean;
	/** Corner radius in px. Defaults to a full pill. */
	radius?: number;
	variant?: RimLightVariant;
	class?: string;
	children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, "class" | "children"> = $props();

let el = $state<HTMLDivElement>();
let box = $state<RimLightBox>({ w: 640, h: 52 });

$effect(() => {
	const node = el;
	if (!node) return;
	const observer = new ResizeObserver(() => {
		box = { w: Math.max(1, node.clientWidth), h: Math.max(1, node.clientHeight) };
	});
	observer.observe(node);
	return () => observer.disconnect();
});

const corner = $derived(radius ?? 9999);
const s = $derived(rimLight({ variant }));

setRimLight({
	get box() {
		return box;
	},
	get rx() {
		return radius ?? box.h / 2;
	},
	get corner() {
		return corner;
	},
	get active() {
		return active;
	},
});
</script>

<div
	{...rest}
	bind:this={el}
	data-slot="rim-light"
	data-active={active}
	aria-busy={active || undefined}
	class={cn(s.root(), classProp)}
	style:border-radius="{corner}px"
>
	<span aria-hidden="true" class={s.surface()} style:border-radius="{corner}px"></span>
	{@render children?.()}
</div>
