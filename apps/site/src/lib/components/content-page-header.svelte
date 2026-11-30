<script lang="ts">
import type { Snippet } from "svelte";
import PageCrumbs from "./page-crumbs.svelte";

let {
	title,
	description,
	meta,
	actions,
	outline,
	anchorId,
}: {
	/** Id for the title block, for pages whose header wrapper cannot carry it. */
	anchorId?: string;
	title: string;
	description?: string;
	meta?: Snippet;
	actions?: Snippet;
	/** Sits right under the breadcrumb: the small-screen outline. */
	outline?: Snippet;
} = $props();
</script>

<!-- `contents`: the sticky outline then sticks for the whole page, not just this header's height. -->
<header class="contents">
	<!-- From lg the site header carries the trail. -->
	<PageCrumbs class="mb-4 text-md lg:hidden" />

	{#if outline}{@render outline()}{/if}

	<div id={anchorId} class={["scroll-mt-[calc(var(--header-h)+1.5rem)] grid min-w-0 gap-x-6 @xl:grid-cols-[minmax(0,1fr)_auto]", outline && "mt-4 lg:mt-0"]}>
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
