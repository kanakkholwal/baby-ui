<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { expandableCard } from "../variants";

/** Trailing detail before the chip: a status badge, a count, an avatar stack. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span {...rest} data-slot="expandable-card-aside" class={cn(expandableCard().aside(), classProp)}>
	{@render children?.()}
</span>
