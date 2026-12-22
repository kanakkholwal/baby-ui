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
const open = $derived(contact.status !== "success");
</script>

<!-- Your fields and submit button; folds away once `status` is `success`. -->
<div data-slot="contact-section-fields" data-open={open} inert={!open} class={contact.styles.fold()}>
	<div {...rest} class={cn(contact.styles.foldInner(), classProp)}>
		{@render children?.()}
	</div>
</div>
