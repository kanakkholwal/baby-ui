<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contentSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLLIElement> & { children?: Snippet } = $props();
const section = contentSectionState();
</script>

<li data-slot="content-section-stat" {...rest} class={cn(section.styles.stat(), classProp)}>
	{@render children?.()}
</li>
