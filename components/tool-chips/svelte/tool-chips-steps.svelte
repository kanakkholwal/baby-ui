<script lang="ts">
import { Accordion } from "bits-ui";
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { toolChipsState } from "./context";

let { class: classProp, children }: { class?: string; children?: Snippet } = $props();
const run = toolChipsState("ToolChipsSteps");
</script>

<!-- The tool calls; arrow keys move between rows and each one expands on its own. -->
<Accordion.Root
	type="multiple"
	bind:value={() => run.value, (next) => run.setValue(next)}
	data-slot="tool-chips-steps"
	class={cn(run.styles.steps(), classProp)}
>
	{@render children?.()}
</Accordion.Root>
