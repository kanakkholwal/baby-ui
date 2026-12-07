<script lang="ts">
import {
	Trace,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/components/svelte/trace";

// A framed plan: done steps check off, the live one shimmers, the rest wait.
const PLAN = [
	{ title: "Find where the install policy lives", status: undefined },
	{ title: "Pin minimumReleaseAge to 3 days", status: undefined },
	{ title: "Run the test suite", status: "running" },
	{ title: "Open a pull request", status: "pending" },
] as const;
</script>

<Trace variant="framed" class="max-w-md">
	{#each PLAN as step (step.title)}
		<TraceLine status={step.status}>
			<TraceIcon>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d={step.status ? "M12 12h.01" : "m5 12.5 4.5 4.5L19 7"} />
				</svg>
			</TraceIcon>
			<TraceTitle>{step.title}</TraceTitle>
		</TraceLine>
	{/each}
</Trace>
