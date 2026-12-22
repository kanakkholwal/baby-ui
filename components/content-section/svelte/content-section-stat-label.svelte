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

<span data-slot="content-section-stat-label" {...rest} class={cn(section.styles.statLabel(), classProp)}>
	{@render children?.()}
</span>
