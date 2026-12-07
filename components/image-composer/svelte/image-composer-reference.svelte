<script lang="ts">
import ComposerMenuHint from "../../composer/svelte/composer-menu-hint.svelte";
import ComposerMenuItem from "../../composer/svelte/composer-menu-item.svelte";
import ComposerMenuLabel from "../../composer/svelte/composer-menu-label.svelte";
import ComposerMenuText from "../../composer/svelte/composer-menu-text.svelte";
import ComposerMenuTitle from "../../composer/svelte/composer-menu-title.svelte";
import DropdownMenu from "../../dropdown-menu/svelte/dropdown-menu.svelte";
import DropdownMenuContent from "../../dropdown-menu/svelte/dropdown-menu-content.svelte";
import DropdownMenuTrigger from "../../dropdown-menu/svelte/dropdown-menu-trigger.svelte";
import { cn } from "../../lib/cn";
import { type ImageReference, roleLabel } from "../options";
import { imageComposer } from "../variants";
import { getImageComposer } from "./context";

/** One reference: the picture, a role the agent reads, and remove. */
let { reference, class: classProp }: { reference: ImageReference; class?: string } =
	$props();

const ctx = getImageComposer("ImageComposerReference");
const s = imageComposer();
const label = $derived(roleLabel(ctx.roles, reference.role));
const uploading = $derived(reference.progress !== undefined);

function update(patch: Partial<ImageReference> | null) {
	ctx.references = patch
		? ctx.references.map((entry) =>
				entry.id === reference.id ? { ...entry, ...patch } : entry,
			)
		: ctx.references.filter((entry) => entry.id !== reference.id);
}
</script>

<li data-slot="image-composer-reference" data-role={reference.role} class={cn(s.tile(), classProp)}>
	<img src={reference.src} alt={reference.alt ?? ""} data-uploading={uploading} class={s.image()} />
	{#if uploading}
		<span role="progressbar" aria-label="Uploading" aria-valuenow={reference.progress} class={s.progress()}>
			<span class={s.progressFill()} style:width="{reference.progress}%"></span>
		</span>
	{/if}
	<DropdownMenu>
		<DropdownMenuTrigger disabled={ctx.busy}>
			{#snippet child({ props })}
				<button type="button" {...props} aria-label="Role: {label}. Change" class={s.role()}>
					{label}
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
						><path d="m6 9 6 6 6-6" /></svg
					>
				</button>
			{/snippet}
		</DropdownMenuTrigger>
		<DropdownMenuContent align="start" side="top" class="w-max min-w-40">
			<ComposerMenuLabel>Use this picture for</ComposerMenuLabel>
			{#each ctx.roles as role (role.value)}
				<ComposerMenuItem active={role.value === reference.role} onSelect={() => update({ role: role.value })}>
					<ComposerMenuText>
						<ComposerMenuTitle>{role.label}</ComposerMenuTitle>
						<ComposerMenuHint>{role.hint}</ComposerMenuHint>
					</ComposerMenuText>
				</ComposerMenuItem>
			{/each}
		</DropdownMenuContent>
	</DropdownMenu>
	<button
		type="button"
		disabled={ctx.busy}
		aria-label="Remove {reference.alt || 'reference'}"
		class={s.remove()}
		onclick={() => update(null)}
	>
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
			><path d="M18 6 6 18M6 6l12 12" /></svg
		>
	</button>
</li>
