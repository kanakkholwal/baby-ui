<script lang="ts">
import {
	CardStack,
	CardStackControls,
	CardStackDecide,
	CardStackUndo,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { DESTINATIONS } from "../data/card-stack";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof CardStack>>(props));
const big = "size-14 [&_svg]:size-6";
</script>

{#snippet glyph(d: string)}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path {d} /></svg>
{/snippet}

<CardStack
	items={DESTINATIONS}
	getKey={(item) => item.city}
	getLabel={(item) => item.city}
	labels={{ left: "Skip", right: "Shortlist" }}
	outcomes={{ left: "skipped", right: "shortlisted" }}
	label="Destinations"
	variant={p.variant ?? "stack"}
	size={p.size ?? "default"}
	buttons={false}
>
	{#snippet card(item)}
		<div class="flex h-full flex-col">
			<img src={item.image} alt="" class="min-h-0 w-full flex-1 object-cover" draggable="false" />
			<div class="p-4">
				<p class="font-medium text-foreground">{item.city}</p>
				<p class="text-muted-foreground text-sm">{item.country} · {item.note}</p>
			</div>
		</div>
	{/snippet}
	{#if p.buttons ?? true}
		<CardStackControls class="items-center gap-4">
			<CardStackDecide side="left" variant="outline" size="icon-xl" roundness="full" class="{big} text-destructive-strong" aria-label="Skip">
				{@render glyph("M18 6 6 18M6 6l12 12")}
			</CardStackDecide>
			<CardStackUndo variant="secondary" size="icon-xl" roundness="full" class={big} aria-label="Undo">
				{@render glyph("M5 12a7 7 0 1 0 2.1-5M5 5v4h4")}
			</CardStackUndo>
			<CardStackDecide side="right" size="icon-xl" roundness="full" class={big} aria-label="Shortlist">
				{@render glyph("M12 19s-6.5-4-6.5-9A3.5 3.5 0 0 1 12 7.8 3.5 3.5 0 0 1 18.5 10c0 5-6.5 9-6.5 9Z")}
			</CardStackDecide>
		</CardStackControls>
	{/if}
</CardStack>
