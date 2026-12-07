<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { expandableCard } from "../variants";

/** Actions at the foot of the details. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLDivElement> = $props();
</script>

<div {...rest} data-slot="expandable-card-footer" class={cn(expandableCard().footer(), classProp)}>
	{@render children?.()}
</div>
