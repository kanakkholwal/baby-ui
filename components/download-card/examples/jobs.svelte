<script lang="ts">
import {
	DownloadCard,
	DownloadCardActions,
	DownloadCardCancel,
	DownloadCardHeader,
	DownloadCardMedia,
	DownloadCardPause,
	DownloadCardProgress,
	DownloadCardRetry,
	DownloadCardStats,
	type DownloadCardStatus,
	DownloadCardText,
	DownloadCardTitle,
	type DownloadStep,
} from "@baby-ui/components/svelte/download-card";

const MB = 1024 ** 2;
const UPLOAD: DownloadStep[] = [{ id: "upload", label: "Upload", unit: "bytes" }];
const SYNC: DownloadStep[] = [{ id: "sync", label: "Sync", unit: "count", noun: "file" }];

type Job = {
	name: string;
	steps: DownloadStep[];
	status: DownloadCardStatus;
	value: number;
	max: number;
	error?: string;
};

let jobs = $state<Job[]>([
	{ name: "Photo library backup", steps: SYNC, status: "queued", value: 0, max: 1280 },
	{
		name: "design-tokens.fig",
		steps: UPLOAD,
		status: "paused",
		value: 38 * MB,
		max: 96 * MB,
	},
	{
		name: "dataset.parquet",
		steps: UPLOAD,
		status: "failed",
		value: 12 * MB,
		max: 640 * MB,
		error: "Network lost at 12 MB",
	},
]);
const set = (name: string, status: DownloadCardStatus) =>
	(jobs = jobs.map((job) => (job.name === name ? { ...job, status } : job)));
const remove = (name: string) => (jobs = jobs.filter((job) => job.name !== name));
</script>

<div class="grid w-full max-w-sm gap-4 rounded-2xl bg-card p-4">
	{#each jobs as job (job.name)}
		<DownloadCard
			variant="plain"
			steps={job.steps}
			status={job.status}
			value={job.value}
			max={job.max}
			error={job.error}
		>
			<DownloadCardHeader>
				<DownloadCardMedia />
				<DownloadCardText>
					<DownloadCardTitle>{job.name}</DownloadCardTitle>
					<DownloadCardStats />
				</DownloadCardText>
				<DownloadCardActions>
					<DownloadCardPause onPause={() => set(job.name, "paused")} onResume={() => set(job.name, "running")} />
					<DownloadCardRetry onRetry={() => set(job.name, "queued")} />
					<DownloadCardCancel onCancel={() => remove(job.name)} />
				</DownloadCardActions>
			</DownloadCardHeader>
			<DownloadCardProgress label={job.name} />
		</DownloadCard>
	{/each}
</div>
