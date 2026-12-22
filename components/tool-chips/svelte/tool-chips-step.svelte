<script lang="ts">
import { Accordion } from "bits-ui";
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import type { ToolChipsStepStatus } from "../variants";
import { setToolChipsStep, toolChipsState } from "./context";

let {
	value,
	status = "done",
	index,
	class: classProp,
	children,
}: {
	/** Stable id for the step's open state. */
	value: string;
	status?: ToolChipsStepStatus;
	/** Position in the run, for the 30ms entrance stagger. */
	index?: number;
	class?: string;
	children?: Snippet;
} = $props();
const run = toolChipsState("ToolChipsStep");
setToolChipsStep({
	get status() {
		return status;
	},
});
</script>

<Accordion.Item
	{value}
	data-slot="tool-chips-step"
	data-status={status}
	style={index === undefined ? undefined : `--tool-index: ${index}`}
	class={cn(run.styles.step(), classProp)}
>
	{@render children?.()}
</Accordion.Item>
