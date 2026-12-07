<script lang="ts">
import Button, { type ButtonProps } from "../../button/svelte/button.svelte";
import type { CardDecision } from "../deck";
import { getCardStack } from "./context";

/** Decides the top card for one side; children replace the default icon and label. */
let {
	side,
	children,
	...rest
}: { side: CardDecision } & Omit<ButtonProps, "href" | "onclick"> = $props();

const stack = getCardStack("CardStackDecide");
</script>

<Button
	data-slot="card-stack-decide"
	data-side={side}
	aria-disabled={!stack.canDecide || undefined}
	onclick={() => stack.canDecide && stack.decide(side)}
	{...rest}
>
	{#if children}
		{@render children()}
	{:else}
		{@render stack.icon(side === "left" ? "x" : "check")}{stack.labels[side]}
	{/if}
</Button>
