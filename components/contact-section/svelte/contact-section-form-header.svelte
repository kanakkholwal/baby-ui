<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contactSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();
const contact = contactSectionState();
</script>

<div data-slot="contact-section-form-header" {...rest} class={cn(contact.styles.formHeader(), classProp)}>
	{@render children?.()}
</div>
