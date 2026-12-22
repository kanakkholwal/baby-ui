<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contentSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLElement> & { children?: Snippet } = $props();
const section = contentSectionState();
</script>

<!-- The line to remember: a highlighter band sweeps under it as the reader scrolls to it. -->
<mark data-slot="content-section-highlight" {...rest} class={cn(section.styles.highlight(), classProp)}>
	{@render children?.()}
</mark>
