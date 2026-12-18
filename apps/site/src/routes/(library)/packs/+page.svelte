<script lang="ts">
import { IconArrowRight } from "@baby-ui/icons";
import Seo from "#lib/components/seo.svelte";
import { breadcrumbLd, collectionLd } from "#lib/seo.js";
import type { PageProps } from "./$types";

let { data }: PageProps = $props();

const SHOWN = 5;
</script>

<Seo
	title="Packs"
	description="Components grouped by the screen they build, each installed with one command."
	jsonLd={[
		collectionLd({
			name: "Packs",
			description: "Components grouped by the screen they build, each installed with one command.",
			path: "/packs",
			items: data.packs.map((pack) => ({
				name: pack.label,
				path: `/packs/${pack.id}`,
				description: pack.blurb,
			})),
		}),
		breadcrumbLd([{ name: "Packs", path: "/packs" }]),
	]}
/>

<main class="w-full min-w-0 py-6 xl:col-span-2">
	<header class="flex flex-col gap-1.5 pb-6">
		<h1 class="m-0 font-display text-foreground text-title">Packs</h1>
		<p class="m-0 max-w-xl text-pretty text-muted-foreground text-sm">
			Components that build one kind of screen together. Install a whole pack with one command.
		</p>
	</header>

	<ul class="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-3 p-0">
		{#each data.packs as pack (pack.id)}
			<li class="contents">
				<a
					href="/packs/{pack.id}"
					class="group flex flex-col rounded-panel bg-card p-1 text-foreground no-underline outline-none transition-[background-color] duration-(--duration-fast) ease-(--ease-ui-out) hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
				>
					<div class="flex flex-1 flex-col gap-3 rounded-card bg-background p-4">
						<div class="flex flex-col gap-1">
							<h2 class="m-0 font-medium text-lead">{pack.label}</h2>
							<p class="m-0 line-clamp-2 text-pretty text-muted-foreground text-sm">{pack.blurb}</p>
						</div>
						<ul class="m-0 mt-auto flex list-none flex-wrap gap-1.5 p-0">
							{#each pack.names.slice(0, SHOWN) as name (name)}
								<li class="rounded-full bg-muted px-2 py-0.5 text-muted-foreground text-xs">{name}</li>
							{/each}
							{#if pack.names.length > SHOWN}
								<li class="rounded-full px-1 py-0.5 text-muted-foreground text-xs">+{pack.names.length - SHOWN} more</li>
							{/if}
						</ul>
					</div>
					<div class="flex items-center justify-between gap-3 px-2.5 pt-2 pb-1 text-muted-foreground text-xs">
						<span class="tabular-nums">{pack.names.length} components</span>
						<span class="inline-flex items-center gap-1 text-foreground">
							Open
							<IconArrowRight
								size={14}
								aria-hidden="true"
								class="transition-transform duration-(--duration-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"
							/>
						</span>
					</div>
				</a>
			</li>
		{/each}
	</ul>
</main>
