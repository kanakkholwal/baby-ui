<script lang="ts">
import { IconArrowRight, IconArrowUpRight, IconRefresh } from "@baby-ui/icons";
import { Button } from "@baby-ui/svelte/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@baby-ui/svelte/collapsible";
import CopyButton from "#lib/components/copy-button.svelte";
import { REPO_URL } from "#lib/seo.js";
import { page } from "$app/state";

/** The library's crash boundary: a screen in the content area; the header and sidebar keep working. */
let { error, reset }: { error: unknown; reset: () => void } = $props();

const message = $derived(
	error instanceof Error ? error.message || error.name : String(error ?? "Unknown error"),
);
const path = $derived(page.url.pathname);
const details = $derived(`${message}\n\nPage: ${path}`);
const report = $derived(
	`${REPO_URL}/issues/new?${new URLSearchParams({
		title: `Page crashed: ${path}`,
		body: `**Page:** ${path}\n\n**Error:**\n\`\`\`\n${message}\n\`\`\``,
	})}`,
);

// Each block rises in one stagger step after the last; reduced motion drops the rise.
const step = (n: number) => `animation-delay: calc(var(--stagger-step) * ${n})`;
</script>

<section
	role="alert"
	class="mx-auto flex min-h-[calc(100dvh-var(--header-h)-4rem)] w-full max-w-2xl flex-col items-center justify-center px-4 py-12 text-center"
>
	<!-- The figure's box is reserved, so the copy never shifts when it loads. -->
	<div class="card-fade-up pointer-events-none -mb-2 aspect-[620/440] w-full max-w-60">
		{#await import("#lib/components/missing-figure.svelte") then { default: MissingFigure }}
			<MissingFigure />
		{/await}
	</div>

	<span
		class="card-fade-up inline-flex items-center gap-2 rounded-full bg-destructive/10 px-2.5 py-0.5 font-mono text-destructive-strong text-xs"
		style={step(1)}
	>
		<span class="size-1.5 rounded-full bg-destructive motion-safe:animate-pulse" aria-hidden="true"></span>
		Render error
	</span>
	<h1
		class="card-fade-up m-0 mt-4 text-balance font-display text-foreground text-title md:text-display"
		style={step(2)}
	>
		This page didn't render
		<span class="block text-muted-foreground">The rest still works.</span>
	</h1>
	<p class="card-fade-up mt-3 max-w-md text-pretty text-muted-foreground" style={step(3)}>
		Load it again, or pick another component from the sidebar.
	</p>

	<div class="card-fade-up mt-6 flex flex-wrap items-center justify-center gap-2" style={step(4)}>
		<Button size="lg" variant="dark" class="rounded-full px-5" onclick={reset}>
			<IconRefresh />
			Try again
		</Button>
		<Button href="/components" size="lg" variant="secondary" class="group rounded-full px-5">
			Browse components
			<IconArrowRight
				aria-hidden="true"
				class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
			/>
		</Button>
	</div>

	<div class="card-fade-up mt-10 w-full max-w-lg" style={step(5)}>
		<Collapsible>
			<div class="flex items-center justify-center gap-4">
				<CollapsibleTrigger class="w-auto text-muted-foreground text-xs">Error details</CollapsibleTrigger>
				<a
					href={report}
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center gap-1 rounded-sm text-muted-foreground text-xs outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
				>
					Report on GitHub
					<IconArrowUpRight class="size-3.5" />
				</a>
			</div>
			<CollapsibleContent class="px-0 pb-0">
				<div class="relative mt-3 rounded-xl bg-muted/60 p-3 pr-11 text-left">
					<pre class="m-0 whitespace-pre-wrap break-words font-mono text-foreground text-xs leading-5">{details}</pre>
					<CopyButton text={details} iconOnly class="absolute top-2 right-2" />
				</div>
			</CollapsibleContent>
		</Collapsible>
	</div>
</section>
