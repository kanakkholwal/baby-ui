<script lang="ts">
import { Skeleton } from "@baby-ui/svelte/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@baby-ui/svelte/tabs";
import type { Snippet } from "svelte";
import { track } from "#lib/analytics.js";
import type { InstallSource } from "#lib/source.js";
import CodeBlock from "./code-block.svelte";
import InstallCommand from "./install-command.svelte";
import PmCommand from "./pm-command.svelte";
import SourceFiles from "./source-files.svelte";

let {
	slug,
	dependencies,
	source,
	css = [],
	dialect = "ts",
	aside,
}: {
	slug: string;
	dependencies: string[];
	/** JSON with the highlighted files and CSS, fetched the first time Manual opens. */
	source: string;
	/** Class and keyframe names the item adds to the global stylesheet. */
	css?: string[];
	dialect?: string;
	/** Shares the method row, at its right end. */
	aside?: Snippet;
} = $props();

const cache = new Map<string, Promise<InstallSource>>();
function load(url: string) {
	let pending = cache.get(url);
	if (!pending) {
		pending = fetch(url).then((res) => {
			if (!res.ok) throw new Error(String(res.status));
			return res.json() as Promise<InstallSource>;
		});
		pending.catch(() => cache.delete(url));
		cache.set(url, pending);
	}
	return pending;
}

const classes = $derived(css.filter((name) => name.startsWith(".")));
const keyframes = $derived(css.length - classes.length);

let mode = $state("cli");
const manual = (step: string) => ({
	event: "install_copied",
	props: { item: slug, method: "manual", step },
});
</script>

<Tabs
	bind:value={
		() => mode,
		(next) => {
			mode = next;
			track("install_method_selected", { method: next });
		}
	}
	variant="segment"
	size="sm"
>
	<div class="flex items-center justify-between gap-2">
		<!-- TabsList fills its parent, so it gets the free space and the aside keeps its own. -->
		<div class="min-w-0 flex-1">
			<TabsList aria-label="Install method">
				<TabsTrigger value="cli">CLI</TabsTrigger>
				<TabsTrigger value="manual">Manual</TabsTrigger>
			</TabsList>
		</div>
		{@render aside?.()}
	</div>
	<TabsContent value="cli">
		<InstallCommand {slug} />
		<p class="mt-2 text-muted-foreground text-xs leading-relaxed">
			{#if css.length}
				Also writes
				{#each classes as name, i (name)}
					<code class="rounded bg-muted px-1 text-foreground">{name}</code>{i < classes.length - 1 ? ", " : ""}
				{/each}
				{#if keyframes}{classes.length ? " and " : ""}{keyframes} keyframe{keyframes === 1 ? "" : "s"}{/if}
				to your global stylesheet.
			{:else}
				Writes no CSS of its own: Tailwind utilities and the shared motion tokens.
			{/if}
		</p>
	</TabsContent>
	<!-- Manual fetches the source, so it renders only once opened. -->
	<TabsContent value="manual">
		{#if mode === "manual"}
		<ol class="flex flex-col gap-6">
			{#if dependencies.length}
				<li>
					<p class="mb-2 text-foreground text-sm">Install the dependencies.</p>
					<PmCommand
						kind="add"
						args={dependencies.join(" ")}
						analytics={manual("dependencies")}
					/>
				</li>
			{/if}
			{#await load(source)}
				<li role="status" aria-label="Loading source files" class="w-full">
					<div class="min-w-0 max-w-full rounded-card bg-card p-4">
						<div class="flex items-center gap-2">
							<Skeleton width="3rem" height="1.25rem" />
							<Skeleton width="8rem" height="1rem" />
						</div>
						<div class="mt-4 flex flex-col gap-2">
							<Skeleton height="0.8rem" width="90%" />
							<Skeleton height="0.8rem" width="75%" />
							<Skeleton height="0.8rem" width="85%" />
							<Skeleton height="0.8rem" width="60%" />
							<Skeleton height="0.8rem" width="80%" />
						</div>
					</div>
				</li>
			{:then { files, css }}
				<li>
					<p class="mb-2 text-foreground text-sm">Copy each file to the path shown.</p>
					<SourceFiles {files} {dialect} analytics={manual("source")} />
				</li>
				{#if css}
					<li>
						<p class="mb-2 text-foreground text-sm">Add this to your global stylesheet.</p>
						<CodeBlock
							code={css.code}
							html={css.html}
							lang="css"
							analytics={manual("css")}
						/>
					</li>
				{/if}
			{:catch}
				<li role="alert" class="text-muted-foreground text-sm">
					Could not load the source files.
					<a href={source} class="underline">Open them as JSON</a>.
				</li>
			{/await}
			<li>
				<p class="text-muted-foreground text-sm">
					Add <code class="rounded bg-muted px-1 text-foreground">tokens.json</code> once with
					the CLI; it holds the motion variables every component reads.
				</p>
			</li>
		</ol>
		{/if}
	</TabsContent>
</Tabs>
