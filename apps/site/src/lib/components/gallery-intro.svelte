<script lang="ts">
import { IconShuffle, IconTerminal2 } from "@baby-ui/icons";
import { Button } from "@baby-ui/svelte/button";
import type { CardItem } from "#lib/registry.js";
import { goto } from "$app/navigation";
import ContentPageHeader from "./content-page-header.svelte";

let {
	title,
	description,
	items,
}: {
	title: string;
	description: string;
	/** What "Surprise me" picks from. */
	items: CardItem[];
} = $props();

function surprise() {
	const pick = items[Math.floor(Math.random() * items.length)];
	if (pick) void goto(pick.href);
}
</script>

<div class="@container">
	<ContentPageHeader {title} {description}>
		{#snippet actions()}
			<Button
				variant="secondary"
				size="icon-sm"
				class="rounded-full"
				aria-label="Surprise me"
				title="Surprise me: open a random component"
				onclick={surprise}
			>
				<IconShuffle />
			</Button>
			<Button href="/docs/installation" variant="secondary" size="sm" class="rounded-full">
				<IconTerminal2 />Install
			</Button>
		{/snippet}
	</ContentPageHeader>
</div>
