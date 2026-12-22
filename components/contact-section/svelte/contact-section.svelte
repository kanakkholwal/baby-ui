<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import {
	type ContactSectionStatus,
	type ContactSectionVariant,
	contactSection,
} from "../variants";
import { setContactSection } from "./context";

let {
	variant = "split",
	value = $bindable(),
	defaultValue = null,
	onValueChange,
	status = "idle",
	class: className,
	children,
	...rest
}: Omit<HTMLAttributes<HTMLElement>, "defaultValue"> & {
	/** `split` sets the form beside the copy; `stacked` centres everything in one column. */
	variant?: ContactSectionVariant;
	/** The chosen channel's `value`; setting this, `defaultValue` or `onValueChange` makes channels pickable. Bindable. */
	value?: string | null;
	defaultValue?: string | null;
	onValueChange?: (value: string | null) => void;
	status?: ContactSectionStatus;
	children?: Snippet;
} = $props();

const titleId = $props.id();
const formTitleId = `${titleId}-form`;
const styles = $derived(contactSection({ variant }));
// svelte-ignore state_referenced_locally
let own = $state<string | null>(defaultValue);
const chosen = $derived(value !== undefined ? value : own);
const selectable = $derived(
	value !== undefined || defaultValue !== null || onValueChange !== undefined,
);

setContactSection({
	titleId,
	formTitleId,
	get styles() {
		return styles;
	},
	get value() {
		return chosen;
	},
	get selectable() {
		return selectable;
	},
	get status() {
		return status;
	},
	setValue(next) {
		if (value === undefined) own = next;
		else value = next;
		onValueChange?.(next);
	},
});
</script>

<!-- ContactSectionHeader, ContactSectionChannels, and a ContactSectionForm with your fields. -->
<section
	data-slot="contact-section"
	data-variant={variant}
	data-status={status}
	aria-labelledby={titleId}
	{...rest}
	class={cn(styles.root(), className)}
>
	<div class={styles.inner()}>{@render children?.()}</div>
</section>
