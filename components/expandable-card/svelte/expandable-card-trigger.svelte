<script lang="ts">
import type { Collapsible as CollapsiblePrimitive } from "bits-ui";
import CollapsibleTrigger from "../../collapsible/svelte/collapsible-trigger.svelte";
import { cn } from "../../lib/cn";
import { expandableCard } from "../variants";
import { getExpandableCard } from "./context";

/** The header, and the button that opens the card; a turning chip closes the row. */
let {
	children,
	class: classProp,
	...rest
}: Omit<CollapsiblePrimitive.TriggerProps, "child"> = $props();

const card = getExpandableCard("ExpandableCardTrigger");
const s = $derived(expandableCard({ variant: card.variant, size: card.size }));
</script>

<CollapsibleTrigger {...rest} class={cn(s.trigger(), classProp)}>
	{@render children?.()}
	<span data-slot="expandable-card-chip" aria-hidden="true" class={s.chip()}>
		<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
			><path d="m4 6 4 4 4-4" /></svg
		>
	</span>
</CollapsibleTrigger>
