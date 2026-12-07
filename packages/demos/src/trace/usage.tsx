import { Trace, TraceIcon, TraceLine, TraceTitle } from "@baby-ui/react";

export function Example() {
	return (
		<Trace>
			<TraceLine>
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
						<path d="m20 20-3.5-3.5M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" />
					</svg>
				</TraceIcon>
				<TraceTitle>Searched for minimumReleaseAge</TraceTitle>
			</TraceLine>
		</Trace>
	);
}
