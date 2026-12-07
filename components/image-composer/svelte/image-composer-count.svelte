<script lang="ts">
import ComposerChip from "../../composer/svelte/composer-chip.svelte";
import ComposerMenuIcon from "../../composer/svelte/composer-menu-icon.svelte";
import ComposerMenuItem from "../../composer/svelte/composer-menu-item.svelte";
import ComposerMenuLabel from "../../composer/svelte/composer-menu-label.svelte";
import ComposerMenuText from "../../composer/svelte/composer-menu-text.svelte";
import ComposerMenuTitle from "../../composer/svelte/composer-menu-title.svelte";
import DropdownMenu from "../../dropdown-menu/svelte/dropdown-menu.svelte";
import DropdownMenuContent from "../../dropdown-menu/svelte/dropdown-menu-content.svelte";
import DropdownMenuTrigger from "../../dropdown-menu/svelte/dropdown-menu-trigger.svelte";
import { imageComposer } from "../variants";
import { getImageComposer } from "./context";

/** How many pictures one generation makes. */
let { class: classProp }: { class?: string } = $props();

const ctx = getImageComposer("ImageComposerCount");
const s = imageComposer();
</script>

{#snippet cells(count: number)}
	<span aria-hidden="true" class={s.grid()} style:grid-template-columns="repeat({count > 1 ? 2 : 1}, 1fr)">
		{#each { length: Math.min(count, 4) }, index (index)}<span class={s.cell()}></span>{/each}
	</span>
{/snippet}

<DropdownMenu>
	<DropdownMenuTrigger disabled={ctx.busy}>
		{#snippet child({ props })}
			<ComposerChip
				{...props}
				data-slot="image-composer-count"
				aria-label="{ctx.count} {ctx.count === 1 ? 'image' : 'images'}"
				menu
				class={classProp}
			>
				{#snippet icon()}{@render cells(ctx.count)}{/snippet}
				×{ctx.count}
			</ComposerChip>
		{/snippet}
	</DropdownMenuTrigger>
	<DropdownMenuContent align="start" side="top" class="w-max min-w-40">
		<ComposerMenuLabel>Images per run</ComposerMenuLabel>
		{#each ctx.counts as entry (entry)}
			<ComposerMenuItem active={entry === ctx.count} onSelect={() => (ctx.count = entry)}>
				<ComposerMenuIcon>{@render cells(entry)}</ComposerMenuIcon>
				<ComposerMenuText><ComposerMenuTitle>{entry} {entry === 1 ? "image" : "images"}</ComposerMenuTitle></ComposerMenuText>
			</ComposerMenuItem>
		{/each}
	</DropdownMenuContent>
</DropdownMenu>
