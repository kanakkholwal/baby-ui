<script lang="ts">
import Button, { type ButtonProps } from "../../button/svelte/button.svelte";
import { cardStack } from "../variants";
import { getCardStack } from "./context";

/** Brings the last decided card back; children replace the default icon and label. */
let { children, ...rest }: Omit<ButtonProps, "href" | "onclick"> = $props();

const stack = getCardStack("CardStackUndo");
</script>

<Button
	data-slot="card-stack-undo"
	aria-disabled={!stack.canUndo || undefined}
	onclick={stack.undo}
	{...rest}
>
	{#if children}
		{@render children()}
	{:else}
		{@render stack.icon("undo")}<span class={cardStack().undoLabel()}>Undo</span>
	{/if}
</Button>
