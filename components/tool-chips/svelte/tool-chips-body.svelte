<script lang="ts">
import { Collapsible } from "bits-ui";
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { toolChipsState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();
const run = toolChipsState("ToolChipsBody");
</script>

<!-- The folding body: ToolChipsSteps, then ToolChipsDiffs. Mounted while closed so it folds. -->
<Collapsible.Content forceMount>
	{#snippet child({ props, open })}
		<div {...props} data-slot="tool-chips-body" inert={!open} class={run.styles.panel()}>
			<div class={run.styles.panelInner()}>
				<div {...rest} class={cn(run.styles.body(), classProp)}>{@render children?.()}</div>
			</div>
		</div>
	{/snippet}
</Collapsible.Content>
