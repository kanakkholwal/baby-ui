<script lang="ts">
import { IconChevronRight } from "@baby-ui/icons";
import type { Snippet } from "svelte";

let {
	title,
	description,
	breadcrumbs,
	meta,
	actions,
	outline,
	anchorId,
}: {
	/** Id for the title block, for pages whose header wrapper cannot carry it. */
	anchorId?: string;
	title: string;
	description?: string;
	breadcrumbs: { label: string; href?: string }[];
	meta?: Snippet;
	actions?: Snippet;
	/** Sits right under the breadcrumb: the small-screen outline. */
	outline?: Snippet;
} = $props();
</script>

<!-- `contents`: the sticky outline then sticks for the whole page, not just this header's height. -->
<header class="contents">
	<nav aria-label="Breadcrumb" class="flex items-center gap-1.5 text-md">
		{#each breadcrumbs as item, index (item.label)}
			{#if index > 0}<IconChevronRight size={12} class="text-muted-foreground" />{/if}
			{#if item.href}
				<a
					href={item.href}
					class="text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground motion-reduce:transition-none"
				>
					{item.label}
				</a>
			{:else}
				<span aria-current="page" class="font-medium text-foreground">{item.label}</span>
			{/if}
		{/each}
	</nav>

	{#if outline}{@render outline()}{/if}

	<div id={anchorId} class="mt-4 scroll-mt-[calc(var(--header-h)+1.5rem)] grid min-w-0 gap-x-6 @xl:grid-cols-[minmax(0,1fr)_auto]">
		<div class="flex min-w-0 flex-wrap items-center gap-3 @xl:col-start-1 @xl:row-start-1">
			<h1 class="text-balance text-foreground text-title">{title}</h1>
			{@render meta?.()}
		</div>

		{#if description}
			<p class="mt-2 max-w-2xl text-pretty text-lead text-muted-foreground @xl:col-start-1">
				{description}
			</p>
		{/if}
		{#if actions}
			<div class="mt-4 flex shrink-0 flex-wrap items-center gap-2 self-start @xl:col-start-2 @xl:row-start-1 @xl:mt-0">
				{@render actions()}
			</div>
		{/if}
	</div>
</header>
