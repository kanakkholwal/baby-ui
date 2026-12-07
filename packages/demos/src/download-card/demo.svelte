<script lang="ts">
import {
	Button,
	DownloadCard,
	DownloadCardActions,
	DownloadCardCancel,
	DownloadCardContent,
	DownloadCardDescription,
	DownloadCardFooter,
	DownloadCardHeader,
	DownloadCardMedia,
	DownloadCardPause,
	DownloadCardPercent,
	DownloadCardProgress,
	DownloadCardStats,
	type DownloadCardStatus,
	DownloadCardSteps,
	DownloadCardText,
	DownloadCardTitle,
	type DownloadStep,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof DownloadCard>>(props));

const STEPS: DownloadStep[] = [
	{ id: "download", label: "Download", unit: "bytes" },
	{ id: "verify", label: "Verify" },
	{ id: "install", label: "Install" },
];
const TOTAL = 240 * 1024 ** 2;
const RATE = 48 * 1024 ** 2;
const TICK = 200;
const START = {
	stage: "download",
	status: "running" as DownloadCardStatus,
	value: 0,
	wait: 0,
};

// The demo plays an update end to end; the card only renders the values it is given.
function step(job: typeof START): typeof START {
	if (job.status !== "running") return job;
	if (job.stage === "download") {
		const value = job.value + (RATE * TICK) / 1000;
		return value >= TOTAL ? { ...job, stage: "verify", value: 0 } : { ...job, value };
	}
	if (job.stage === "verify")
		return job.value >= 100
			? { ...job, stage: "install", wait: 0 }
			: { ...job, value: job.value + 5 };
	return job.wait >= 2000
		? { ...job, status: "done" }
		: { ...job, wait: job.wait + TICK };
}

let job = $state(START);

$effect(() => {
	const id = setInterval(() => (job = step(job)), TICK);
	return () => clearInterval(id);
});

const bytes = $derived(job.stage === "download");
</script>

<div class="w-full max-w-sm">
	<DownloadCard
		steps={STEPS}
		step={job.stage}
		status={job.status}
		value={job.stage === "install" ? undefined : job.value}
		max={bytes ? TOTAL : undefined}
		rate={bytes ? RATE : undefined}
		variant={p.variant}
	>
		<DownloadCardContent>
			<DownloadCardHeader>
				<DownloadCardMedia />
				<DownloadCardText>
					<DownloadCardTitle>Baby UI 2.4.0</DownloadCardTitle>
					<DownloadCardDescription>2.3.1 → 2.4.0 · 12 new components</DownloadCardDescription>
				</DownloadCardText>
				<DownloadCardPercent />
			</DownloadCardHeader>
			<DownloadCardSteps />
			<DownloadCardProgress label="Baby UI 2.4.0 update" />
		</DownloadCardContent>
		<DownloadCardFooter>
			<DownloadCardStats />
			{#if job.status === "done"}
				<Button size="sm" onclick={() => (job = START)}>Restart to update</Button>
			{:else}
				<DownloadCardActions>
					<DownloadCardPause
						onPause={() => (job = { ...job, status: "paused" })}
						onResume={() => (job = { ...job, status: "running" })}
					/>
					<DownloadCardCancel onCancel={() => (job = START)} />
				</DownloadCardActions>
			{/if}
		</DownloadCardFooter>
	</DownloadCard>
</div>
