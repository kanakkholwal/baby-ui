import { Trace, TraceIcon, TraceLine, TraceTitle } from "@baby-ui/components/react/trace";

const PLAN = [
	{ title: "Find where the install policy lives", status: undefined },
	{ title: "Pin minimumReleaseAge to 3 days", status: undefined },
	{ title: "Run the test suite", status: "running" },
	{ title: "Open a pull request", status: "pending" },
] as const;

/** A framed plan: done steps check off, the live one shimmers, the rest wait. */
export default function Plan() {
	return (
		<Trace variant="framed" className="max-w-md">
			{PLAN.map((step) => (
				<TraceLine key={step.title} status={step.status}>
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
							<path d={step.status ? "M12 12h.01" : "m5 12.5 4.5 4.5L19 7"} />
						</svg>
					</TraceIcon>
					<TraceTitle>{step.title}</TraceTitle>
				</TraceLine>
			))}
		</Trace>
	);
}
