<script lang="ts">
import {
	Trace,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/components/svelte/trace";

// Each line is a link: it hugs its line and takes the focus ring.
const SOURCES = [
	{
		title: "minimumReleaseAge setting",
		site: "pnpm.io",
		href: "https://pnpm.io/settings",
	},
	{
		title: "Supply chain attacks on npm",
		site: "github.blog",
		href: "https://github.blog",
	},
	{
		title: "Configuring pnpm workspaces",
		site: "pnpm.io",
		href: "https://pnpm.io/workspaces",
	},
];
</script>

<Trace class="max-w-md">
	{#each SOURCES as source (source.href)}
		<a href={source.href} target="_blank" rel="noreferrer">
			<TraceLine>
				<TraceIcon>
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" /></svg>
				</TraceIcon>
				<TraceTitle>{source.title}</TraceTitle>
				<TraceDescription>{source.site}</TraceDescription>
			</TraceLine>
		</a>
	{/each}
</Trace>
