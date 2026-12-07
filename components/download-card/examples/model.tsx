import {
	DownloadCard,
	DownloadCardContent,
	DownloadCardDescription,
	DownloadCardFooter,
	DownloadCardHeader,
	DownloadCardMedia,
	DownloadCardPercent,
	DownloadCardProgress,
	DownloadCardStats,
	DownloadCardSteps,
	DownloadCardText,
	DownloadCardTitle,
	type DownloadStep,
} from "@baby-ui/components/react/download-card";

const GB = 1024 ** 3;
const STEPS: DownloadStep[] = [
	{ id: "download", label: "Download", unit: "bytes" },
	{ id: "verify", label: "Verify" },
	{ id: "load", label: "Load" },
];

export default function DownloadCardModel() {
	return (
		<DownloadCard
			steps={STEPS}
			step="download"
			value={3.2 * GB}
			max={4.9 * GB}
			rate={0.04 * GB}
			className="w-full max-w-sm"
		>
			<DownloadCardContent>
				<DownloadCardHeader>
					<DownloadCardMedia />
					<DownloadCardText>
						<DownloadCardTitle>Llama 3.1 8B Instruct</DownloadCardTitle>
						<DownloadCardDescription>
							Q4_K_M · runs on 8 GB of memory
						</DownloadCardDescription>
					</DownloadCardText>
					<DownloadCardPercent />
				</DownloadCardHeader>
				<DownloadCardSteps />
				<DownloadCardProgress label="Llama 3.1 8B Instruct" />
			</DownloadCardContent>
			<DownloadCardFooter>
				<DownloadCardStats />
			</DownloadCardFooter>
		</DownloadCard>
	);
}
