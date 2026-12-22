<script lang="ts">
import { RadioGroup } from "bits-ui";
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { attachRadioPill } from "../../radio-group/glide";
import { contactSectionState } from "./context";

let {
	class: classProp,
	children,
	"aria-label": label = "Who to contact",
	...rest
}: HTMLAttributes<HTMLUListElement> & { children?: Snippet } = $props();
const contact = contactSectionState();
let list = $state<HTMLUListElement>();
let pill = $state<HTMLSpanElement>();
$effect(() => {
	if (contact.selectable && list && pill)
		return attachRadioPill(list, pill, '[data-slot="contact-section-channel"]');
});
</script>

{#snippet items()}
	<ul
		bind:this={list}
		data-slot="contact-section-channels"
		{...rest}
		class={cn(contact.styles.channels(), classProp)}
	>
		{#if contact.selectable}<span bind:this={pill} aria-hidden="true" class={contact.styles.channelsPill()}></span>{/if}
		{@render children?.()}
	</ul>
{/snippet}

<!-- A radio group when the section is pickable, so arrow keys move the choice. -->
{#if contact.selectable}
	<RadioGroup.Root
		aria-label={label}
		bind:value={() => contact.value ?? "", (next) => contact.setValue(next || null)}
	>
		{@render items()}
	</RadioGroup.Root>
{:else}
	{@render items()}
{/if}
