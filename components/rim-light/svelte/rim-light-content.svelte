<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { rimLight } from "../variants";

/** The wrapped content, stacked above the light. */
let {
	class: classProp,
	children,
	...rest
}: { class?: string; children?: Snippet } & Omit<
	HTMLAttributes<HTMLDivElement>,
	"class" | "children"
> = $props();
</script>

<div {...rest} data-slot="rim-light-content" class={cn(rimLight().content(), classProp)}>
	{@render children?.()}
</div>
