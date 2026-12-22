<script lang="ts">
import HoverCard from "../../hover-card/svelte/hover-card.svelte";
import HoverCardContent from "../../hover-card/svelte/hover-card-content.svelte";
import HoverCardTrigger from "../../hover-card/svelte/hover-card-trigger.svelte";
import { cn } from "../../lib/cn";
import type { ToolDiffLine } from "../variants";
import { toolChipsState } from "./context";

let {
	file,
	added,
	removed = 0,
	lines,
	label,
	index,
	class: classProp,
}: {
	file: string;
	added: number;
	removed?: number;
	/** The hunk to preview on hover or focus; without it the chip is static. */
	lines?: ToolDiffLine[];
	/** Accessible name for the preview trigger. */
	label?: string;
	/** Position in the run, for the 30ms entrance stagger. */
	index?: number;
	class?: string;
} = $props();
const run = toolChipsState("ToolChipsDiff");
const style = $derived(index === undefined ? undefined : `--tool-index: ${index}`);
</script>

{#snippet counts()}
	<span class={run.styles.added()}>+{added}</span>
	{#if removed > 0}<span class={run.styles.removed()}>−{removed}</span>{/if}
{/snippet}

<!-- A changed file with signed counts; hover or focus it for the hunk. -->
{#if lines?.length}
	<HoverCard>
		<HoverCardTrigger
			data-slot="tool-chips-diff"
			tabindex={0}
			aria-label={label ?? `Preview changes to ${file}`}
			{style}
			class={cn(run.styles.diff(), classProp)}
		>
			<span class={run.styles.diffFile()}>{file}</span>
			{@render counts()}
		</HoverCardTrigger>
		<HoverCardContent align="start" class={run.styles.preview()}>
			<div class={run.styles.previewHead()}>
				<span class="min-w-0 truncate text-muted-foreground">{file}</span>
				<span class="flex shrink-0 gap-1.5">{@render counts()}</span>
			</div>
			<div class={run.styles.previewBody()}>
				{#each lines as line, lineIndex (lineIndex)}
					<div data-tone={line.tone} class={run.styles.previewLine()}>
						<span aria-hidden="true" class="w-3 shrink-0 select-none">{line.tone === "add" ? "+" : line.tone === "del" ? "−" : " "}</span>
						<span class="min-w-0 truncate">{line.text}</span>
					</div>
				{/each}
			</div>
		</HoverCardContent>
	</HoverCard>
{:else}
	<span data-slot="tool-chips-diff" {style} class={cn(run.styles.diff(), classProp)}>
		<span class={run.styles.diffFile()}>{file}</span>
		{@render counts()}
	</span>
{/if}
