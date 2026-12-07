<script lang="ts">
import { CodeBlock, CodeBlockContent } from "@baby-ui/components/svelte/code-block";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/components/svelte/trace";

// A failed tool call opens on its error output.
const STACK =
	"TypeError: Cannot read properties of undefined (reading 'map')\n    at renderRows (src/table.ts:42:18)\n    at main (src/index.ts:9:3)";
</script>

<Trace class="max-w-md">
	<TraceCollapsible open>
		<TraceCollapsibleTrigger>
			<TraceLine status="error">
				<TraceIcon>
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 4 4-4 4m6 1h8" /></svg>
				</TraceIcon>
				<TraceTitle>Ran node src/index.ts</TraceTitle>
				<TraceDescription>exit 1</TraceDescription>
			</TraceLine>
		</TraceCollapsibleTrigger>
		<TraceCollapsibleContent>
			<CodeBlock variant="destructive" size="sm">
				<CodeBlockContent code={STACK} wrap />
			</CodeBlock>
		</TraceCollapsibleContent>
	</TraceCollapsible>
</Trace>
