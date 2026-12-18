<script lang="ts">
import { Select as SelectPrimitive } from "bits-ui";
import { cn } from "../../lib/cn";
import { menu } from "../../lib/menu";
import { ANCHORED } from "../../lib/svelte/anchor";
import type { SelectContentSize } from "../variants";
import { getSelectSize } from "./context";

let {
	class: classProp,
	children,
	side = "bottom",
	sideOffset = 6,
	align = "start",
	alignOffset = 0,
	alignItemWithTrigger = false,
	size: sizeProp,
	ref = $bindable(null),
	...rest
}: SelectPrimitive.ContentProps & {
	/** Match the trigger's `size`. */
	size?: SelectContentSize;
	/** Opens over the trigger with the selected option centred on it, its text over the value. */
	alignItemWithTrigger?: boolean;
} = $props();

const rootSize = getSelectSize();
const size = $derived(sizeProp ?? rootSize());
let shift = $state<{ side: number; align: number } | null>(null);

// bits-ui only places content as a popper, so the aligned mode is its own offsets, measured on open.
$effect(() => {
	const content = ref;
	if (!alignItemWithTrigger || !content) {
		shift = null;
		return;
	}
	const trigger = document.querySelector<HTMLElement>(`[aria-controls="${content.id}"]`);
	const item =
		content.querySelector<HTMLElement>("[data-selected]") ??
		content.querySelector<HTMLElement>("[role=option]");
	if (!trigger || !item) return;
	const t = trigger.getBoundingClientRect();
	const c = content.getBoundingClientRect();
	const i = item.getBoundingClientRect();
	const itemPad = Number.parseFloat(getComputedStyle(item).paddingInlineStart) || 0;
	const triggerPad = Number.parseFloat(getComputedStyle(trigger).paddingInlineStart) || 0;
	shift = {
		side: -(t.height / 2 + (i.top - c.top) + i.height / 2),
		align: triggerPad - (i.left - c.left) - itemPad,
	};
});
</script>

<SelectPrimitive.Portal>
	<SelectPrimitive.Content
		bind:ref
		side={alignItemWithTrigger ? "bottom" : side}
		sideOffset={shift?.side ?? sideOffset}
		align={alignItemWithTrigger ? "start" : align}
		alignOffset={shift?.align ?? alignOffset}
		{...rest}
		data-slot="select-content"
		data-size={size}
		data-align-trigger={alignItemWithTrigger || undefined}
		class={cn(
			ANCHORED,
			menu({ size }).surface(),
			// At least the trigger's width, growing to the longest option so labels never clip.
			"static z-50 max-h-[min(16rem,var(--bits-select-content-available-height))] w-max min-w-[var(--bits-select-anchor-width)] max-w-[min(24rem,var(--bits-select-content-available-width))] overflow-x-hidden overflow-y-auto scroll-area",
			// Over the trigger there is no side to lean from, as Base UI marks with side "none": fade and scale only.
			"data-[align-trigger]:data-[state=closed]:data-[side=bottom]:translate-y-0 starting:data-[align-trigger]:data-[state=open]:data-[side=bottom]:translate-y-0",
			classProp,
		)}
	>
		<SelectPrimitive.Viewport>
			{@render children?.()}
		</SelectPrimitive.Viewport>
	</SelectPrimitive.Content>
</SelectPrimitive.Portal>
