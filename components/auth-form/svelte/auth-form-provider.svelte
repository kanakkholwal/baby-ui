<script lang="ts">
import type { Snippet } from "svelte";
import Button from "../../button/svelte/button.svelte";
import { authFormState } from "./context";

let {
	value,
	icon,
	children,
	class: classProp,
}: {
	/** Passed to `onProvider`; matches `pendingProvider` while its redirect runs. */
	value: string;
	/** Your brand mark; the component ships none. Declare it inside the children. */
	icon?: Snippet;
	/** The provider's name, read into "Continue with {provider}". */
	children: Snippet;
	class?: string;
} = $props();

const ctx = authFormState("AuthFormProvider");
const parts = $derived(ctx.labels.continueWith.split("{provider}"));
</script>

<Button
	type="button"
	variant="outline"
	size={ctx.size}
	loading={ctx.pendingProvider === value}
	disabled={ctx.busy || (ctx.pendingProvider !== undefined && ctx.pendingProvider !== value)}
	onclick={() => ctx.onProvider?.(value)}
	class={classProp}
>
	{#if icon}<span class={ctx.s.providerIcon()}>{@render icon()}</span>{/if}
	{#if parts[0]}<span class={ctx.s.providerVerb()}>{parts[0]}</span>{/if}{@render children()}{#if parts[1]}<span class={ctx.s.providerVerb()}>{parts[1]}</span>{/if}
</Button>
