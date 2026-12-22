<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { toolChipsState, toolChipsStep } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLSpanElement> & { children?: Snippet } = $props();
const run = toolChipsState("ToolChipsStepLabel");
const step = toolChipsStep();
</script>

<span
	{...rest}
	data-slot="tool-chips-step-label"
	class={cn(run.styles.label(), step.status === "running" && run.styles.labelRunning(), classProp)}
>
	{@render children?.()}
</span>
