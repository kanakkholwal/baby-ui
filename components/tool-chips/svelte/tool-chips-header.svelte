<script lang="ts">
import { Collapsible } from "bits-ui";
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import type { ToolChipsStepStatus } from "../variants";
import { toolChipsState } from "./context";
import ToolChipsStatus from "./tool-chips-status.svelte";

let {
	status,
	class: classProp,
	children,
	...rest
}: Omit<Collapsible.TriggerProps, "children" | "child"> & {
	/** `running` spins beside the label while any step is still working. */
	status?: ToolChipsStepStatus;
	children?: Snippet;
} = $props();
const run = toolChipsState("ToolChipsHeader");
</script>

<!-- Folds the whole run; the label is yours, e.g. "Ran 3 tools". -->
<Collapsible.Trigger {...rest} data-slot="tool-chips-header" class={cn(run.styles.header(), classProp)}>
	<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" class={run.styles.chevron()}>
		<path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
	<span class={cn(run.styles.headerLabel(), status === "running" && run.styles.labelRunning())}>
		{@render children?.()}
	</span>
	<!-- Only working or failed runs earn a glyph; a finished run reads from its label. -->
	{#if status && status !== "done"}<span class={run.styles.mark()}><ToolChipsStatus {status} /></span>{/if}
</Collapsible.Trigger>
