<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { toolChipsState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();
const run = toolChipsState("ToolChipsDiffs");
</script>

<!-- The files the run changed: ToolChipsDiff chips, then an optional ToolChipsMore. -->
<div {...rest} data-slot="tool-chips-diffs" class={cn(run.styles.diffs(), classProp)}>
	{@render children?.()}
</div>
