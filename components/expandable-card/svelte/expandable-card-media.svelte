<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { expandableCard } from "../variants";

let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span {...rest} data-slot="expandable-card-media" aria-hidden="true" class={cn(expandableCard().media(), classProp)}>
	{@render children?.()}
</span>
