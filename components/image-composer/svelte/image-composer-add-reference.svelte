<script lang="ts">
import type { Snippet } from "svelte";
import { cn } from "../../lib/cn";
import { imageComposer } from "../variants";
import { getImageComposer } from "./context";

/** Opens the file picker and takes drops; wide with a hint until the first reference lands. */
let {
	accept = "image/*",
	children,
	class: classProp,
}: { accept?: string; children?: Snippet; class?: string } = $props();

const ctx = getImageComposer("ImageComposerAddReference");
const s = imageComposer();
const empty = $derived(ctx.references.length === 0);
let input = $state<HTMLInputElement>();
let dragging = $state(false);

function take(files: FileList | null | undefined) {
	const images = [...(files ?? [])].filter((file) => file.type.startsWith("image/"));
	if (images.length) ctx.onAddReferences?.(images);
}
</script>

{#if ctx.onAddReferences}
	<li class={empty ? "flex flex-1" : "flex"}>
	<button
		type="button"
		data-slot="image-composer-add"
		data-dragging={dragging}
		disabled={ctx.busy}
		aria-label={empty ? undefined : "Add reference"}
		class={cn(s.add(), empty ? s.addEmpty() : "size-18", classProp)}
		onclick={() => input?.click()}
		ondragover={(event) => {
			event.preventDefault();
			dragging = true;
		}}
		ondragleave={() => (dragging = false)}
		ondrop={(event) => {
			event.preventDefault();
			dragging = false;
			take(event.dataTransfer?.files);
		}}
	>
		<span class="size-5">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
				><path d="M12 5v14M5 12h14" /></svg
			>
		</span>
		{#if empty}
			<span class="font-medium text-foreground text-sm">
				{#if children}{@render children()}{:else}Add reference images{/if}
				<span class={s.addHint()}>Steer style, subject, pose or palette</span>
			</span>
		{/if}
		<input
			bind:this={input}
			type="file"
			{accept}
			multiple
			hidden
			onchange={(event) => {
				take(event.currentTarget.files);
				event.currentTarget.value = "";
			}}
		/>
	</button>
	</li>
{/if}
