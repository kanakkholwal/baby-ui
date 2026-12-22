<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contentSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLUListElement> & { children?: Snippet } = $props();
const section = contentSectionState();
</script>

<!-- Figures that back the prose: ContentSectionStat items of a value and a label. -->
<ul data-slot="content-section-stats" {...rest} class={cn(section.styles.stats(), classProp)}>
	{@render children?.()}
</ul>
