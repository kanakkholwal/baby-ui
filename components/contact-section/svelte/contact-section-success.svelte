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
const open = $derived(contact.status === "success");
</script>

<!-- The thank-you note; folds in with a drawn check once `status` is `success`. -->
<div
	data-slot="contact-section-success"
	data-open={open}
	role="status"
	class={cn("group/success", contact.styles.fold())}
>
	<div
		aria-hidden={!open || undefined}
		{...rest}
		class={cn(contact.styles.foldInner(), contact.styles.success(), classProp)}
	>
		<span class={contact.styles.successMark()}>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.25"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				class="size-6"
			>
				<path pathLength="1" d="m5 12.5 4.5 4.5L19 7.5" />
			</svg>
		</span>
		{#if open}{@render children?.()}{/if}
	</div>
</div>
