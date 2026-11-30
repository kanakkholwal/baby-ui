<script lang="ts">
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@baby-ui/svelte/breadcrumb";
import { pageCrumbs } from "#lib/page-crumbs.js";
import { page } from "$app/state";

let { class: classProp }: { class?: string } = $props();

const crumbs = $derived(pageCrumbs(page));
</script>

{#if crumbs.length}
	<Breadcrumb class={classProp}>
		<BreadcrumbList class="flex-nowrap whitespace-nowrap">
			{#each crumbs as crumb, index (crumb.label)}
				{#if index > 0}<BreadcrumbSeparator />{/if}
				<BreadcrumbItem>
					{#if crumb.href}
						<BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
					{:else}
						<BreadcrumbPage>{crumb.label}</BreadcrumbPage>
					{/if}
				</BreadcrumbItem>
			{/each}
		</BreadcrumbList>
	</Breadcrumb>
{/if}
