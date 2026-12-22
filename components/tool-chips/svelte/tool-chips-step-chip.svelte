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
const run = toolChipsState("ToolChipsStepChip");
</script>

<!-- What the call touched: a file, a command, a query. -->
<span {...rest} data-slot="tool-chips-step-chip" class={cn(run.styles.chip(), classProp)}>{@render children?.()}</span>
