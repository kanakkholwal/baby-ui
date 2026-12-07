<script lang="ts">
import ComposerChip from "../../composer/svelte/composer-chip.svelte";
import ComposerMenuHint from "../../composer/svelte/composer-menu-hint.svelte";
import ComposerMenuIcon from "../../composer/svelte/composer-menu-icon.svelte";
import ComposerMenuItem from "../../composer/svelte/composer-menu-item.svelte";
import ComposerMenuLabel from "../../composer/svelte/composer-menu-label.svelte";
import ComposerMenuText from "../../composer/svelte/composer-menu-text.svelte";
import ComposerMenuTitle from "../../composer/svelte/composer-menu-title.svelte";
import DropdownMenu from "../../dropdown-menu/svelte/dropdown-menu.svelte";
import DropdownMenuContent from "../../dropdown-menu/svelte/dropdown-menu-content.svelte";
import DropdownMenuTrigger from "../../dropdown-menu/svelte/dropdown-menu-trigger.svelte";
import { aspectBox } from "../options";
import { imageComposer } from "../variants";
import { getImageComposer } from "./context";

/** The picture's shape: a chip showing the outline, and a menu of shapes. */
let { class: classProp }: { class?: string } = $props();

const ctx = getImageComposer("ImageComposerAspect");
const s = imageComposer();
const current = $derived(
	ctx.aspects.find((entry) => entry.value === ctx.aspect) ?? ctx.aspects[0],
);
</script>

{#snippet outline(ratio: number)}
	{@const box = aspectBox(ratio)}
	<span aria-hidden="true" class={s.aspect()}>
		<span class={s.aspectShape()} style:width="{box.width}px" style:height="{box.height}px"></span>
	</span>
{/snippet}

<DropdownMenu>
	<DropdownMenuTrigger disabled={ctx.busy}>
		{#snippet child({ props })}
			<ComposerChip {...props} data-slot="image-composer-aspect" aria-label="Shape: {current?.label}" menu class={classProp}>
				{#snippet icon()}{@render outline(current?.ratio ?? 1)}{/snippet}
				{current?.value}
			</ComposerChip>
		{/snippet}
	</DropdownMenuTrigger>
	<DropdownMenuContent align="start" side="top" class="w-max min-w-40">
		<ComposerMenuLabel>Shape</ComposerMenuLabel>
		{#each ctx.aspects as entry (entry.value)}
			<ComposerMenuItem active={entry.value === ctx.aspect} onSelect={() => (ctx.aspect = entry.value)}>
				<ComposerMenuIcon>{@render outline(entry.ratio)}</ComposerMenuIcon>
				<ComposerMenuText><ComposerMenuTitle>{entry.label}</ComposerMenuTitle></ComposerMenuText>
				<ComposerMenuHint>{entry.value}</ComposerMenuHint>
			</ComposerMenuItem>
		{/each}
	</DropdownMenuContent>
</DropdownMenu>
