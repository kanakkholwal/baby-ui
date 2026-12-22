<script lang="ts">
import { Collapsible } from "bits-ui";
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { type ToolChipsSize, type ToolChipsVariant, toolChips } from "../variants";
import { setToolChips } from "./context";

let {
	variant = "framed",
	size = "default",
	open = $bindable(true),
	onOpenChange,
	value = $bindable(),
	defaultValue = [],
	onValueChange,
	class: classProp,
	children,
	...rest
}: Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> & {
	/** `framed` holds the steps in a card rim; `plain` sits in the thread. */
	variant?: ToolChipsVariant;
	size?: ToolChipsSize;
	/** Whether the run is expanded. Bindable. */
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Expanded step values; several can be open at once. Bindable. */
	value?: string[];
	defaultValue?: string[];
	onValueChange?: (value: string[]) => void;
	children?: Snippet;
} = $props();

const styles = $derived(toolChips({ variant, size }));
// svelte-ignore state_referenced_locally
let own = $state<string[]>(defaultValue);
const current = $derived(value ?? own);

setToolChips({
	get styles() {
		return styles;
	},
	get value() {
		return current;
	},
	setValue(next) {
		if (value === undefined) own = next;
		else value = next;
		onValueChange?.(next);
	},
});
</script>

<!-- An agent run: ToolChipsHeader, then ToolChipsBody of ToolChipsSteps and ToolChipsDiffs. -->
<Collapsible.Root bind:open {onOpenChange}>
	{#snippet child({ props })}
		<div {...props} {...rest} data-slot="tool-chips" data-variant={variant} class={cn(styles.root(), classProp)}>
			{@render children?.()}
		</div>
	{/snippet}
</Collapsible.Root>
