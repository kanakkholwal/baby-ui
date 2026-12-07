<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { expandableCard } from "../variants";

/** One summary line; wrap a changing value in TextTransition to animate it. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span {...rest} data-slot="expandable-card-description" class={cn(expandableCard().description(), classProp)}>
	{@render children?.()}
</span>
