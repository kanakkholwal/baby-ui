<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contentSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLSpanElement> & { children?: Snippet } = $props();
const section = contentSectionState();
</script>

<!-- The figure; put Rolling Digits inside to count it up on view. -->
<span data-slot="content-section-stat-value" {...rest} class={cn(section.styles.statValue(), classProp)}>
	{@render children?.()}
</span>
