<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { contactSectionState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLSpanElement> & { children?: Snippet } = $props();
const contact = contactSectionState();
</script>

<span
	data-slot="contact-section-channel-icon"
	aria-hidden="true"
	{...rest}
	class={cn(contact.styles.channelIcon(), classProp)}
>
	{@render children?.()}
</span>
