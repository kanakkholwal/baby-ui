"use client";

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
} from "@baby-ui/react";
import { type ComponentProps, useEffect, useState } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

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

export function DownloadCardDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof DownloadCard>>(props);
	const [job, setJob] = useState(START);

	useEffect(() => {
		const id = setInterval(() => setJob(step), TICK);
		return () => clearInterval(id);
	}, []);

	const bytes = job.stage === "download";
	return (
		<div className="w-full max-w-sm">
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
							<DownloadCardDescription>
								2.3.1 → 2.4.0 · 12 new components
							</DownloadCardDescription>
						</DownloadCardText>
						<DownloadCardPercent />
					</DownloadCardHeader>
					<DownloadCardSteps />
					<DownloadCardProgress label="Baby UI 2.4.0 update" />
				</DownloadCardContent>
				<DownloadCardFooter>
					<DownloadCardStats />
					{job.status === "done" ? (
						<Button size="sm" onClick={() => setJob(START)}>
							Restart to update
						</Button>
					) : (
						<DownloadCardActions>
							<DownloadCardPause
								onPause={() => setJob((j) => ({ ...j, status: "paused" }))}
								onResume={() => setJob((j) => ({ ...j, status: "running" }))}
							/>
							<DownloadCardCancel onCancel={() => setJob(START)} />
						</DownloadCardActions>
					)}
				</DownloadCardFooter>
			</DownloadCard>
		</div>
	);
}
