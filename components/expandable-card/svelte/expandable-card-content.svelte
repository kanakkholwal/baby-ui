<script lang="ts">
import type { Snippet } from "svelte";
import CollapsibleContent from "../../collapsible/svelte/collapsible-content.svelte";
import { cn } from "../../lib/cn";
import { expandableCard } from "../variants";
import { getExpandableCard } from "./context";

/** The details; they rise in once the card has room and leave first on close. */
let { children, class: classProp }: { children?: Snippet; class?: string } = $props();

const card = getExpandableCard("ExpandableCardContent");
const s = $derived(expandableCard({ variant: card.variant, size: card.size }));
</script>

<CollapsibleContent class={s.panel()}>
	<div data-slot="expandable-card-content" class={cn(s.body(), classProp)}>
		{@render children?.()}
	</div>
</CollapsibleContent>
