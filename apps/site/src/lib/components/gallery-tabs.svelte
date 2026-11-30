<script lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@baby-ui/svelte/tabs";
import type { CardItem } from "#lib/registry.js";
import CardGallery from "./card-gallery.svelte";

let {
	groups,
	label,
}: {
	groups: { id: string; label: string; items: CardItem[] }[];
	/** Names the tab list for screen readers. */
	label: string;
} = $props();

let picked = $state("");
// Falls back to the first group, so moving between galleries never leaves a stale tab selected.
const active = $derived(groups.find((group) => group.id === picked) ?? groups[0]);
</script>

<Tabs
	bind:value={() => active?.id ?? "", (id) => (picked = id)}
	variant="underline"
	size="sm"
>
	<div class="@container sticky top-(--header-h) z-20 mt-6 bg-background/95 pt-2 backdrop-blur-md">
		<div class="relative">
			<TabsList aria-label={label} class="min-w-full justify-start">
				{#each groups as group (group.id)}
					<TabsTrigger value={group.id}>{group.label}</TabsTrigger>
				{/each}
			</TabsList>
			<!-- One count for the open tab; the sidebar already lists every category's. -->
			<span
				class="pointer-events-none absolute inset-y-0 right-0 hidden items-center text-muted-foreground text-xs tabular-nums @5xl:flex"
			>
				{active?.items.length ?? 0} components
			</span>
		</div>
	</div>
	{#each groups as group (group.id)}
		<TabsContent value={group.id} class="mt-6">
			<h2 class="sr-only">{group.label}, {group.items.length} components</h2>
			<CardGallery items={group.items} mode="grid" />
		</TabsContent>
	{/each}
</Tabs>
