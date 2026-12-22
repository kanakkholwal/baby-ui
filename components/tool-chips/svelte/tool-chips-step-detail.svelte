<script lang="ts">
import { Accordion } from "bits-ui";
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { toolChipsState } from "./context";

let { class: classProp, children }: { class?: string; children?: Snippet } = $props();
const run = toolChipsState("ToolChipsStepDetail");
</script>

<!-- What the tool did, as ToolChipsStepLine items under a hairline guide. -->
<Accordion.Content forceMount>
	{#snippet child({ props, open })}
		<div {...props} data-slot="tool-chips-step-detail" inert={!open} class={run.styles.stepPanel()}>
			<div class="min-h-0 overflow-hidden">
				<div class={cn(run.styles.detail(), classProp)}>{@render children?.()}</div>
			</div>
		</div>
	{/snippet}
</Accordion.Content>
