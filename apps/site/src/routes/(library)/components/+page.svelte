<script lang="ts">
import GalleryIntro from "#lib/components/gallery-intro.svelte";
import GalleryTabs from "#lib/components/gallery-tabs.svelte";
import Seo from "#lib/components/seo.svelte";
import { CATEGORY_LABEL, componentCountLabel } from "#lib/registry.js";
import { breadcrumbLd, collectionLd } from "#lib/seo.js";
import type { PageProps } from "./$types";

let { data }: PageProps = $props();

const total = $derived(data.sections.reduce((n, s) => n + s.items.length, 0));
const fresh = $derived(data.fresh);
const SUMMARY = $derived(
	`${total} components, each with a React and a Svelte port built from one spec.`,
);
const groups = $derived([
	...(fresh.length ? [{ id: "new", label: "Newly added", items: fresh }] : []),
	...data.sections.map((s) => ({
		id: s.category,
		label: CATEGORY_LABEL[s.category],
		items: s.items,
	})),
]);
const everything = $derived(data.sections.flatMap((s) => s.items));
const DESCRIPTION = $derived(
	`Browse ${componentCountLabel(total)} animated, accessible React and Svelte components: controls, blocks, charts, text effects, backgrounds and AI agent UI.`,
);
</script>

<Seo
	title="React & Svelte Components"
	description={DESCRIPTION}
	tag="{componentCountLabel(total)} components"
	jsonLd={[
		collectionLd({
			name: "Baby UI components",
			description: DESCRIPTION,
			path: "/components",
			items: data.sections.flatMap((s) => s.items.map((i) => ({ name: i.name, path: i.href }))),
		}),
		breadcrumbLd([{ name: "Components", path: "/components" }]),
	]}
/>

<main class="w-full min-w-0 py-6 xl:col-span-2">
	<GalleryIntro
		title="React & Svelte components, built to stay yours."
		description={SUMMARY}
		items={everything}
	/>
	<GalleryTabs {groups} label="Component categories" />
</main>
