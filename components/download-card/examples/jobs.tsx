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
} from "@baby-ui/components/react/download-card";
import { useState } from "react";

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

const JOBS: Job[] = [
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
];

export default function DownloadCardJobs() {
	const [jobs, setJobs] = useState(JOBS);
	const set = (name: string, status: DownloadCardStatus) =>
		setJobs((all) => all.map((job) => (job.name === name ? { ...job, status } : job)));
	const remove = (name: string) =>
		setJobs((all) => all.filter((job) => job.name !== name));
	return (
		<div className="grid w-full max-w-sm gap-4 rounded-2xl bg-card p-4">
			{jobs.map((job) => (
				<DownloadCard
					key={job.name}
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
							<DownloadCardPause
								onPause={() => set(job.name, "paused")}
								onResume={() => set(job.name, "running")}
							/>
							<DownloadCardRetry onRetry={() => set(job.name, "queued")} />
							<DownloadCardCancel onCancel={() => remove(job.name)} />
						</DownloadCardActions>
					</DownloadCardHeader>
					<DownloadCardProgress label={job.name} />
				</DownloadCard>
			))}
		</div>
	);
}
