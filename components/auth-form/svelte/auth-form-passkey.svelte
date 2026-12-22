<script lang="ts">
import type { Snippet } from "svelte";
import Button from "../../button/svelte/button.svelte";
import { authFormState } from "./context";

let {
	onclick,
	children,
	class: classProp,
}: { onclick: () => void; children?: Snippet; class?: string } = $props();

const ctx = authFormState("AuthFormPasskey");
</script>

<!-- "Sign in with a passkey"; shown in sign-in mode only. -->
{#if ctx.mode === "sign-in"}
	<Button type="button" variant="outline" size={ctx.size} disabled={ctx.busy} {onclick} class={classProp} data-passkey="">
		<span class={ctx.s.providerIcon()}>
			<!-- A passkey's key: a round bow and a short bitted shaft. -->
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<circle cx="15.5" cy="8.5" r="4.5" />
				<path d="m12.3 11.7-8.3 8.3M7.5 16.5l2 2M5 19l1.5 1.5" />
			</svg>
		</span>
		{#if children}{@render children()}{:else}{ctx.labels.passkey}{/if}
	</Button>
{/if}
