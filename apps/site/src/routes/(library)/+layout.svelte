<script lang="ts">
import PageCrash from "#lib/components/page-crash.svelte";
import SidebarPageLayout from "#lib/components/sidebar-page-layout.svelte";
import { page } from "$app/state";
import type { LayoutProps } from "./$types";

let { data, children }: LayoutProps = $props();
</script>

<SidebarPageLayout groups={data.groups}>
	<!-- Keyed by path so moving to another page always starts from a fresh boundary. A crash in a
	     page's render or effects stays inside the content area; the header and sidebar survive. -->
	{#key page.url.pathname}
		<svelte:boundary onerror={(error) => console.error("Page crashed:", error)}>
			{@render children()}
			{#snippet failed(error, reset)}
				<PageCrash {error} {reset} />
			{/snippet}
		</svelte:boundary>
	{/key}
</SidebarPageLayout>
