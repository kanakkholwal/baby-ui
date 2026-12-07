<script lang="ts">
import type { Snippet } from "svelte";
import { untrack } from "svelte";
import Collapsible from "../../collapsible/svelte/collapsible.svelte";
import { cn } from "../../lib/cn";
import {
	type ExpandableCardSize,
	type ExpandableCardVariant,
	expandableCard,
} from "../variants";
import { setExpandableCard } from "./context";

/** A card that opens in place: width and height grow on one spring, and Escape closes it. */
let {
	children,
	open = $bindable(),
	defaultOpen = false,
	onOpenChange,
	width,
	expandedWidth,
	variant = "framed",
	size = "default",
	class: classProp,
}: {
	children: Snippet;
	/** Bindable. Leave unset to let the card own it. */
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Closed width cap in px; never wider than the container. Fills it when omitted. */
	width?: number;
	/** Open width cap in px, so the card can grow sideways. Defaults to `width`. */
	expandedWidth?: number;
	variant?: ExpandableCardVariant;
	size?: ExpandableCardSize;
	class?: string;
} = $props();

let ownOpen = $state(untrack(() => defaultOpen));
const isOpen = $derived(open ?? ownOpen);
let track = $state<HTMLElement>();
function setOpen(next: boolean) {
	if (open === undefined) ownOpen = next;
	else open = next;
	onOpenChange?.(next);
}
const closedCap = $derived(width ? `${width}px` : "100%");

setExpandableCard({
	get variant() {
		return variant;
	},
	get size() {
		return size;
	},
});
</script>

<!-- Catches Escape bubbling up from the trigger or the panel; the track takes no focus. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	bind:this={track}
	data-slot="expandable-card"
	data-variant={variant}
	class={expandableCard().track()}
	style:--ec-w={closedCap}
	style:--ec-xw={expandedWidth ? `${expandedWidth}px` : closedCap}
	onkeydown={(event) => {
		if (event.key !== "Escape" || !isOpen) return;
		event.preventDefault();
		setOpen(false);
		track?.querySelector<HTMLElement>("[data-slot=collapsible-trigger]")?.focus();
	}}
>
	<Collapsible bind:open={() => isOpen, setOpen} class={cn(expandableCard({ variant }).card(), classProp)}>
		{@render children()}
	</Collapsible>
</div>
