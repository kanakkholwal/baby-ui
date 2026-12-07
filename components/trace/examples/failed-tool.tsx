import { CodeBlock, CodeBlockContent } from "@baby-ui/components/react/code-block";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/components/react/trace";

const STACK =
	"TypeError: Cannot read properties of undefined (reading 'map')\n    at renderRows (src/table.ts:42:18)\n    at main (src/index.ts:9:3)";

/** A failed tool call opens on its error output. */
export default function FailedTool() {
	return (
		<Trace className="max-w-md">
			<TraceCollapsible defaultOpen>
				<TraceCollapsibleTrigger>
					<TraceLine status="error">
						<TraceIcon>
							<svg
								aria-hidden
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="m5 8 4 4-4 4m6 1h8" />
							</svg>
						</TraceIcon>
						<TraceTitle>Ran node src/index.ts</TraceTitle>
						<TraceDescription>exit 1</TraceDescription>
					</TraceLine>
				</TraceCollapsibleTrigger>
				<TraceCollapsibleContent>
					<CodeBlock variant="destructive" size="sm">
						<CodeBlockContent wrap>{STACK}</CodeBlockContent>
					</CodeBlock>
				</TraceCollapsibleContent>
			</TraceCollapsible>
		</Trace>
	);
}
