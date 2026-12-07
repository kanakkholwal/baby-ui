<script lang="ts">
import { IconArrowUpRight, IconDangerTriangle, IconRefresh } from "@baby-ui/icons";
import { Button } from "@baby-ui/svelte/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@baby-ui/svelte/collapsible";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@baby-ui/svelte/empty";
import CopyButton from "#lib/components/copy-button.svelte";
import { REPO_URL } from "#lib/seo.js";
import { page } from "$app/state";

/** The library's crash boundary: plain words up top, the technical error folded away below. */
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
</script>

<!-- A rim with the message inset on top and the details on the rim, like the library's framed cards. -->
<div role="alert" class="mx-auto my-16 w-full max-w-lg rounded-panel bg-card p-1">
	<Empty class="rounded-[calc(var(--radius-panel)-0.25rem)] bg-background shadow-(--surface-shadow)">
		<EmptyHeader>
			<EmptyMedia variant="icon" tone="destructive"><IconDangerTriangle /></EmptyMedia>
			<EmptyTitle>This page hit an error</EmptyTitle>
			<EmptyDescription>
				The header and sidebar still work. Load the page again, or pick another component.
			</EmptyDescription>
		</EmptyHeader>
		<EmptyContent>
			<Button variant="dark" class="rounded-full" onclick={reset}>
				<IconRefresh />
				Try again
			</Button>
			<Button href="/components" variant="secondary" class="rounded-full">Browse components</Button>
		</EmptyContent>
	</Empty>
	<Collapsible class="px-3 pt-1 pb-1.5">
		<div class="flex items-center justify-between gap-3">
			<CollapsibleTrigger class="w-auto text-muted-foreground text-xs">Error details</CollapsibleTrigger>
			<a
				href={report}
				target="_blank"
				rel="noreferrer"
				class="inline-flex items-center gap-1 text-muted-foreground text-xs transition-colors hover:text-foreground"
			>
				Report on GitHub
				<IconArrowUpRight class="size-3.5" />
			</a>
		</div>
		<CollapsibleContent class="px-0 pb-1">
			<div class="relative rounded-xl bg-background p-3 pr-11">
				<pre class="m-0 whitespace-pre-wrap break-words font-mono text-foreground text-xs leading-5">{details}</pre>
				<CopyButton text={details} iconOnly class="absolute top-2 right-2" />
			</div>
		</CollapsibleContent>
	</Collapsible>
</div>
