<script lang="ts">
import { IconArrowRight } from "@baby-ui/icons";
import { ShowcaseGrid, type ShowcaseSpan } from "@baby-ui/svelte/showcase-grid";
import type { CardItem } from "#lib/registry.js";
import ShowcasePanel from "./showcase-panel.svelte";

let { items }: { items: CardItem[] } = $props();

type Cell = {
	slug: string;
	span: ShowcaseSpan;
	class?: string;
	props?: Record<string, unknown>;
	/** Backgrounds render this export full-bleed instead of their boxed demo. */
	entry?: string;
};

// A bento of two-panel rows: each row pairs a live component with a full-bleed background, the
// background switching sides and widths row to row. Tall stacks and swipers stay on their pages.
const CELLS: Cell[] = [
	{
		slug: "prism-gradient",
		span: 7,
		class: "min-h-85 md:min-h-95",
		entry: "PrismGradient",
	},
	{ slug: "voice-orb", span: 5, class: "min-h-85 md:min-h-95" },
	{ slug: "dither-wave", span: 4, class: "min-h-72 md:min-h-90", entry: "DitherWave" },
	{ slug: "composer", span: 8, class: "min-h-85 md:min-h-90" },
	{ slug: "notification-stack", span: 5, class: "min-h-85 md:min-h-95" },
	{ slug: "light-beam", span: 7, class: "min-h-72 md:min-h-95", entry: "LightBeam" },
	{ slug: "github-calendar", span: 8, class: "min-h-85 md:min-h-90" },
	{
		slug: "dappled-light",
		span: 4,
		class: "min-h-72 md:min-h-90",
		entry: "DappledLight",
	},
	{ slug: "reaction-bar", span: 5, class: "min-h-85 md:min-h-90" },
	{ slug: "collection-surfer", span: 7, class: "min-h-85 md:min-h-90" },
];
</script>

<section aria-labelledby="home-showcase-heading" class="mx-auto max-w-7xl px-4 pb-20 md:px-8">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h2 id="home-showcase-heading" class="m-0 font-display text-foreground text-section">Live components</h2>
			<p class="mt-2 text-body text-muted-foreground">Real components, not screenshots. Drag, press and type.</p>
		</div>
		<a
			href="/components"
			class="group inline-flex items-center gap-1.5 rounded-md font-medium text-muted-foreground text-md outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
		>
			Browse all
			<IconArrowRight
				size={14}
				aria-hidden="true"
				class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
			/>
		</a>
	</div>

	<ShowcaseGrid frame="cards" class="mt-6">
		{#each CELLS as cell (cell.slug)}
			<ShowcasePanel
				slug={cell.slug}
				item={items.find((i) => i.slug === cell.slug)}
				span={cell.span}
				class={cell.class}
				props={cell.props}
				entry={cell.entry}
				captioned
			/>
		{/each}
	</ShowcaseGrid>
</section>
