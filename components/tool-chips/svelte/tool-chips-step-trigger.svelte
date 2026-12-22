<script lang="ts">
import { Accordion } from "bits-ui";
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { toolChipsState, toolChipsStep } from "./context";
import ToolChipsStatus from "./tool-chips-status.svelte";

let {
	icon,
	class: classProp,
	children,
}: {
	/** The tool's own icon, shown once the step is done in place of the check. */
	icon?: Snippet;
	class?: string;
	children?: Snippet;
} = $props();
const run = toolChipsState("ToolChipsStepTrigger");
const step = toolChipsStep();
</script>

<!-- The row: status mark, then ToolChipsStepLabel and ToolChipsStepChip. -->
<Accordion.Header level={4}>
	{#snippet child({ props })}
		<div {...props}>
			<Accordion.Trigger data-slot="tool-chips-step-trigger" class={cn(run.styles.stepTrigger(), classProp)}>
				<span class={run.styles.mark()}><ToolChipsStatus status={step.status} {icon} /></span>
				{@render children?.()}
				<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" class={run.styles.stepChevron()}>
					<path d="m6 4 4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</Accordion.Trigger>
		</div>
	{/snippet}
</Accordion.Header>
