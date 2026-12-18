<script lang="ts">
import { IconArrowRight } from "@baby-ui/icons";
import { Badge } from "@baby-ui/svelte/badge";
import { Button } from "@baby-ui/svelte/button";
import { cn } from "@baby-ui/svelte/lib/cn";
import { NAV_ICONS } from "#lib/nav-icons.js";
import type { NavCategory } from "#lib/registry.js";

let {
	categories,
	picks = {},
}: {
	categories: NavCategory[];
	/** A few released components per category, newest first. */
	picks?: Record<string, { name: string; href: string }[]>;
} = $props();

// The two biggest categories take double-width tiles, so the grid reads as a bento, not a list.
const wide = $derived(
	new Set(
		[...categories]
			.sort((a, b) => b.count - a.count)
			.slice(0, 2)
			.map((c) => c.category),
	),
);
</script>

<!-- Browse by what you are building: each category with its icon, size and a few real components. -->
<section aria-labelledby="home-categories-heading" class="mx-auto max-w-7xl px-4 pb-20 md:px-8">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h2 id="home-categories-heading" class="m-0 font-display text-foreground text-section">
				Browse by category
			</h2>
			<p class="mt-2 text-body text-muted-foreground">Start from what you are building.</p>
		</div>
		<a
			href="/components"
			class="group inline-flex items-center gap-1.5 rounded-md font-medium text-muted-foreground text-md outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
		>
			All components
			<IconArrowRight
				size={14}
				aria-hidden="true"
				class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
			/>
		</a>
	</div>
	<ul class="mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each categories as group (group.category)}
			{@const Icon = NAV_ICONS[group.category]}
			{@const big = wide.has(group.category)}
			{@const samples = (picks[group.category] ?? []).slice(0, big ? 5 : 3)}
			<li
				class={cn(
					"group/cat relative flex min-h-48 min-w-0 flex-col rounded-2xl bg-card p-5 transition-[background-color,scale] duration-(--duration-fast) ease-(--ease-ui-out) hover:bg-foreground/[0.03] has-[a.tile:active]:scale-(--press-scale-lg) motion-reduce:transition-none",
					big && "sm:col-span-2",
				)}
			>
				<div class="flex items-center gap-3">
					<span class="grid size-9 shrink-0 place-items-center rounded-xl bg-background text-foreground dark:bg-muted">
						<Icon size={18} aria-hidden="true" />
					</span>
					<h3 class="m-0 min-w-0 truncate font-medium text-foreground text-lead">
						<!-- The heading link covers the tile; the sample links sit above it. -->
						<a
							href={group.href}
							class="tile outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-ring"
						>
							{group.label}
						</a>
					</h3>
					<Badge variant="secondary" size="sm" class="ms-auto tabular-nums">{group.count}</Badge>
					<IconArrowRight
						size={16}
						aria-hidden="true"
						class="-translate-x-1 text-muted-foreground opacity-0 transition-[opacity,translate] duration-(--duration-fast) group-hover/cat:translate-x-0 group-hover/cat:opacity-100 group-has-[a.tile:focus-visible]/cat:translate-x-0 group-has-[a.tile:focus-visible]/cat:opacity-100 motion-reduce:transition-none"
					/>
				</div>
				<p class="mt-3 line-clamp-2 text-pretty text-body text-muted-foreground">{group.blurb}</p>
				{#if samples.length}
					<ul class="relative z-1 mt-auto flex list-none flex-wrap gap-1.5 p-0 pt-4">
						{#each samples as sample (sample.href)}
							<li>
								<Button href={sample.href} size="xs" variant="secondary" roundness="full">{sample.name}</Button>
							</li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ul>
</section>
