<script lang="ts">
import type { Heading } from "#lib/docs-nodes.js";
import { pageOutline } from "#lib/page-outline.svelte.js";
import OutlineMenu from "./outline-menu.svelte";

let { title, items }: { title: string; items: Heading[] } = $props();

let bar = $state<HTMLElement>();

$effect(() => pageOutline.follow(title, items));
</script>

<!-- Publishes the outline for the header's dropdown, and is that dropdown below lg, where the
     header has no room: sticky right under it. -->
<div
	bind:this={bar}
	data-slot="outline-bar"
	class="sticky top-(--header-h) z-30 mt-3 -mx-4 bg-background/85 px-4 backdrop-blur-md lg:hidden"
>
	{#if pageOutline.items.length}<OutlineMenu anchor={bar} />{/if}
</div>
