<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contactSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLHeadingElement> & { children?: Snippet } = $props();
const contact = contactSectionState();
</script>

<h3
	data-slot="contact-section-form-title"
	id={contact.formTitleId}
	{...rest}
	class={cn(contact.styles.formTitle(), classProp)}
>
	<!-- Re-keyed on the chosen channel, so new copy blurs up into place. -->
	{#key contact.value}<span class={contact.styles.swap()}>{@render children?.()}</span>{/key}
</h3>
