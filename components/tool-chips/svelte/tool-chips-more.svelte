<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { toolChipsState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLSpanElement> & { children?: Snippet } = $props();
const run = toolChipsState("ToolChipsMore");
</script>

<!-- Files folded out of view, e.g. "+2 more". -->
<span {...rest} data-slot="tool-chips-more" class={cn(run.styles.more(), classProp)}>{@render children?.()}</span>
