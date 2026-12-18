<script lang="ts">
import { IconArrowRight, IconRefresh } from "@baby-ui/icons";
import { Button } from "@baby-ui/svelte/button";
import { ShowcasePanel, type ShowcaseSpan } from "@baby-ui/svelte/showcase-grid";
import { Spinner } from "@baby-ui/svelte/spinner";
import { demos } from "#lib/demos.js";
import { claim, type LiveSlot, watchLive } from "#lib/live-demo.js";
import type { CardItem } from "#lib/registry.js";
import LiveComponent from "#lib/studio/live-component.svelte";

let {
	slug,
	item,
	span,
	class: classProp = "",
	props: extraProps = {},
	entry,
	captioned = false,
}: {
	slug: string;
	/** Name, link and default props, from the page's server load. */
	item?: CardItem;
	span: ShowcaseSpan;
	class?: string;
	props?: Record<string, unknown>;
	/** Renders this export full-bleed instead of the boxed demo, for backgrounds. */
	entry?: string;
	/** Pins the component's name, linked to its docs, bottom-left; off where the wrapper names it. */
	captioned?: boolean;
} = $props();

const href = $derived(item?.href ?? "/components");
const name = $derived(item?.name ?? slug);
let frame = $state<HTMLElement>();
let live = $state(false);
const slot: LiveSlot = { visible: false, release: () => (live = false) };

// Same rule as the catalog cards: live while resting in view, released far off screen.
$effect(() => {
	if (!frame) return;
	return watchLive(
		frame,
		slot,
		() => {
			if (live) return;
			live = true;
			claim(slot);
		},
		{ deactivate: () => (live = false) },
	);
});

const demoPromise = $derived(live && !entry ? demos[slug]?.() : undefined);
let run = $state(0);
const demoProps = $derived({ ...item?.defaults, ...extraProps });
</script>

<ShowcasePanel {span} class="group/card {classProp}">
	{#snippet actions()}
		<Button size="icon-sm" variant="ghost" aria-label="Replay {name}" onclick={() => run++}>
			<IconRefresh />
		</Button>
	{/snippet}
	{#snippet caption()}
		{#if captioned}
			<a
				{href}
				class="group/link pointer-events-auto inline-flex items-center gap-1.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
			>
				{name}
				<span class="sr-only">docs</span>
				<IconArrowRight
					size={14}
					aria-hidden="true"
					class="-translate-x-1 text-muted-foreground opacity-0 transition-[opacity,translate] duration-(--duration-fast) group-hover/card:translate-x-0 group-hover/card:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
				/>
			</a>
		{:else}
			<a {href} class="pointer-events-auto sr-only focus:not-sr-only focus:rounded-md focus:px-2 focus:py-1 focus:ring-2 focus:ring-ring">Open {name} docs</a>
		{/if}
	{/snippet}
	<div bind:this={frame} class="flex h-full max-h-full w-full min-w-0 items-center justify-center text-base">
		{#if live && entry}
			{#key run}
				<div class="absolute inset-0">
					<LiveComponent {slug} {entry} props={{ ...demoProps, position: "absolute" }} />
				</div>
			{/key}
		{:else if demoPromise}
			{#await demoPromise}
				<Spinner size="sm" label="Loading preview" class="text-muted-foreground" />
			{:then mod}
				{@const Demo = mod.default}
				{#key run}
					<Demo props={demoProps} />
				{/key}
			{/await}
		{/if}
	</div>
</ShowcasePanel>
