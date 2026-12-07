<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { audioComposer } from "../variants";
import { getAudioComposer } from "./context";

/** Adds a line at the end, read by whoever did not speak last. */
let { children, class: classProp }: { children?: Snippet; class?: string } = $props();

const ctx = getAudioComposer("AudioComposerAddLine");
let button = $state<HTMLButtonElement>();

function add() {
	const added = ctx.newLine();
	ctx.lines = [...ctx.lines, added];
	requestAnimationFrame(() =>
		button
			?.closest("form")
			?.querySelector<HTMLTextAreaElement>(`[data-line="${added.id}"] textarea`)
			?.focus(),
	);
}
</script>

<button bind:this={button} type="button" data-slot="audio-composer-add" disabled={ctx.busy} class={cn(audioComposer().add(), classProp)} onclick={add}>
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
		><path d="M12 5v14M5 12h14" /></svg
	>
	{#if children}{@render children()}{:else}Line{/if}
</button>
