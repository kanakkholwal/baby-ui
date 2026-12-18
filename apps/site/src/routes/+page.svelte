<script lang="ts">
import HomeBreadth from "#lib/components/home-breadth.svelte";
import HomeCategories from "#lib/components/home-categories.svelte";
import HomeInstall from "#lib/components/home-install.svelte";
import HomeInteractions from "#lib/components/home-interactions.svelte";
import HomeNew from "#lib/components/home-new.svelte";
import HomeShowcase from "#lib/components/home-showcase.svelte";
import LandingHero from "#lib/components/landing-hero.svelte";
import Seo from "#lib/components/seo.svelte";
import SiteFooter from "#lib/components/site-footer.svelte";
import { componentCountLabel } from "#lib/registry.js";
import {
	DEFAULT_KEYWORDS,
	HOME_TITLE,
	homeDescription,
	itemListLd,
	organizationLd,
	softwareApplicationLd,
	websiteLd,
} from "#lib/seo.js";
import type { PageProps } from "./$types";

let { data }: PageProps = $props();
const total = $derived(data.total ?? 0);

const DESCRIPTION = $derived(homeDescription(total));

// Featured slugs, cycled so the terminal shows the CLI installing something new each beat.
const SHOWCASE = $derived([...data.grid, ...data.fresh].map((item) => item.slug));
let showcaseIndex = $state(0);
const showcaseSlug = $derived(SHOWCASE[showcaseIndex % SHOWCASE.length] ?? "line-chart");

$effect(() => {
	const count = SHOWCASE.length;
	if (count < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const id = setInterval(() => {
		showcaseIndex = (showcaseIndex + 1) % count;
	}, 2400);
	return () => clearInterval(id);
});
</script>

<Seo
	title={HOME_TITLE}
	description={DESCRIPTION}
	tag="{componentCountLabel(total)} components"
	markdown="/llms.txt"
	jsonLd={[
		organizationLd(),
		websiteLd(DESCRIPTION),
		softwareApplicationLd({
			description: DESCRIPTION,
			keywords: DEFAULT_KEYWORDS,
			componentCount: total,
		}),
		itemListLd({
			name: "Featured components",
			items: [...data.grid, ...data.breadth, ...data.motion].map((item) => ({
				name: item.name,
				path: item.href,
			})),
		}),
	]}
/>

<main class="relative">
	<LandingHero {total} />

	<HomeInstall slug={showcaseSlug} />

	<HomeBreadth items={data.breadth} categories={data.categories ?? []} emailHtml={data.emailHtml} ogSlug={data.ogSlug} />

	<HomeShowcase items={data.grid} />

	<HomeInteractions items={data.motion} />

	<HomeCategories categories={data.categories ?? []} picks={data.categoryPicks} />

	{#if data.fresh.length}
		<HomeNew items={data.fresh} count={data.freshCount} />
	{/if}

	<SiteFooter />
</main>
