<script lang="ts">
import ComposerChip from "../../composer/svelte/composer-chip.svelte";
import ComposerMenuItem from "../../composer/svelte/composer-menu-item.svelte";
import ComposerMenuLabel from "../../composer/svelte/composer-menu-label.svelte";
import ComposerMenuText from "../../composer/svelte/composer-menu-text.svelte";
import ComposerMenuTitle from "../../composer/svelte/composer-menu-title.svelte";
import DropdownMenu from "../../dropdown-menu/svelte/dropdown-menu.svelte";
import DropdownMenuContent from "../../dropdown-menu/svelte/dropdown-menu-content.svelte";
import DropdownMenuTrigger from "../../dropdown-menu/svelte/dropdown-menu-trigger.svelte";
import { getAudioComposer } from "./context";

/** Reading speed: a chip and a menu of rates. */
let { class: classProp }: { class?: string } = $props();

const ctx = getAudioComposer("AudioComposerSpeed");
</script>

<DropdownMenu>
	<DropdownMenuTrigger disabled={ctx.busy}>
		{#snippet child({ props })}
			<ComposerChip {...props} data-slot="audio-composer-speed" aria-label="Speed: {ctx.speed} times" menu class={classProp}>{ctx.speed}×</ComposerChip>
		{/snippet}
	</DropdownMenuTrigger>
	<DropdownMenuContent align="start" side="top" class="w-max min-w-32">
		<ComposerMenuLabel>Speed</ComposerMenuLabel>
		{#each ctx.speeds as entry (entry)}
			<ComposerMenuItem active={entry === ctx.speed} onSelect={() => (ctx.speed = entry)}>
				<ComposerMenuText><ComposerMenuTitle>{entry}×</ComposerMenuTitle></ComposerMenuText>
			</ComposerMenuItem>
		{/each}
	</DropdownMenuContent>
</DropdownMenu>
