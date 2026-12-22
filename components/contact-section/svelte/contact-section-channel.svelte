<script lang="ts">
import { RadioGroup } from "bits-ui";
import type { Snippet } from "svelte";
import type { HTMLLiAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contactSectionState, setChannelTitleId } from "./context";

let {
	value,
	class: classProp,
	children,
	...rest
}: HTMLLiAttributes & {
	/** Picks this channel for the form when the section is pickable. */
	value?: string;
	children?: Snippet;
} = $props();
const contact = contactSectionState();
const titleId = $props.id();
setChannelTitleId(titleId);
const pickable = $derived(contact.selectable && value !== undefined);
</script>

<!-- One way to reach you: an icon, a title, a link and a detail line. -->
<li
	data-slot="contact-section-channel"
	data-selected={pickable && contact.value === value}
	{...rest}
	class={cn(contact.styles.channel(), classProp)}
>
	{#if pickable && value !== undefined}
		<RadioGroup.Item
			{value}
			data-slot="contact-section-channel-choice"
			aria-labelledby={titleId}
			class={contact.styles.channelChoice()}
		/>
	{/if}
	{@render children?.()}
</li>
