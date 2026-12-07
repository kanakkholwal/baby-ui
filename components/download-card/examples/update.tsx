import { Button } from "@baby-ui/components/react/button";
import {
	DownloadCard,
	DownloadCardContent,
	DownloadCardDescription,
	DownloadCardFooter,
	DownloadCardHeader,
	DownloadCardMedia,
	DownloadCardProgress,
	DownloadCardStats,
	DownloadCardSteps,
	DownloadCardText,
	DownloadCardTitle,
	type DownloadStep,
} from "@baby-ui/components/react/download-card";
import { useState } from "react";

const STEPS: DownloadStep[] = [
	{ id: "download", label: "Download", unit: "bytes" },
	{ id: "verify", label: "Verify" },
	{ id: "install", label: "Install" },
];

export default function DownloadCardUpdate() {
	const [restarting, setRestarting] = useState(false);
	return (
		<DownloadCard
			steps={STEPS}
			status="done"
			max={86 * 1024 ** 2}
			className="w-full max-w-sm"
		>
			<DownloadCardContent>
				<DownloadCardHeader>
					<DownloadCardMedia />
					<DownloadCardText>
						<DownloadCardTitle>Acme Desktop 5.2</DownloadCardTitle>
						<DownloadCardDescription>
							5.1.4 → 5.2.0 · ready on restart
						</DownloadCardDescription>
					</DownloadCardText>
				</DownloadCardHeader>
				<DownloadCardSteps />
				<DownloadCardProgress label="Acme Desktop 5.2 update" />
			</DownloadCardContent>
			<DownloadCardFooter>
				<DownloadCardStats />
				<Button
					size="sm"
					loading={restarting}
					loadingLabel="Restarting…"
					onClick={() => setRestarting(true)}
				>
					Restart to update
				</Button>
			</DownloadCardFooter>
		</DownloadCard>
	);
}
