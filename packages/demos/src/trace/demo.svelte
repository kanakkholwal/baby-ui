<script lang="ts">
import {
	CodeBlock,
	CodeBlockContent,
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";
import { type TraceIcon as Icon, INSTALL_OUTPUT, TRACE_ICONS } from "../data/trace";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof Trace>>(props));
</script>

{#snippet glyph(name: Icon)}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
		<path d={TRACE_ICONS[name]} />
	</svg>
{/snippet}

<Trace variant={p.variant} class="max-w-md">
	<TraceLine>
		<TraceIcon>{@render glyph("search")}</TraceIcon>
		<TraceTitle>Searched for minimumReleaseAge</TraceTitle>
		<TraceDescription>4 results</TraceDescription>
	</TraceLine>
	<TraceLine>
		<TraceIcon>{@render glyph("file")}</TraceIcon>
		<TraceTitle>Read pnpm-workspace.yaml</TraceTitle>
	</TraceLine>
	<TraceCollapsible>
		<TraceCollapsibleTrigger>
			<TraceLine>
				<TraceIcon>{@render glyph("terminal")}</TraceIcon>
				<TraceTitle>Ran pnpm install</TraceTitle>
				<TraceDescription>2.4s</TraceDescription>
			</TraceLine>
		</TraceCollapsibleTrigger>
		<TraceCollapsibleContent>
			<CodeBlock size="sm">
				<CodeBlockContent code={INSTALL_OUTPUT} />
			</CodeBlock>
		</TraceCollapsibleContent>
	</TraceCollapsible>
	<TraceLine>
		<TraceIcon>{@render glyph("edit")}</TraceIcon>
		<TraceTitle>Edited pnpm-workspace.yaml</TraceTitle>
		<TraceDescription>+2 −1</TraceDescription>
	</TraceLine>
	<TraceLine status="running">
		<TraceIcon>{@render glyph("test")}</TraceIcon>
		<TraceTitle>Running the test suite</TraceTitle>
	</TraceLine>
	<TraceLine status="pending">
		<TraceIcon>{@render glyph("pr")}</TraceIcon>
		<TraceTitle>Open a pull request</TraceTitle>
	</TraceLine>
</Trace>
