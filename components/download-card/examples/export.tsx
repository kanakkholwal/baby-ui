import {
	DownloadCard,
	DownloadCardDescription,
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

const STEPS: DownloadStep[] = [
	{ id: "render", label: "Render", unit: "count", noun: "page" },
	{ id: "compress", label: "Compress" },
	{ id: "upload", label: "Upload", unit: "bytes" },
];

export default function DownloadCardExport() {
	return (
		<DownloadCard
			steps={STEPS}
			step="render"
			value={12}
			max={40}
			rate={3}
			variant="card"
			className="w-full max-w-sm"
		>
			<DownloadCardHeader>
				<DownloadCardMedia>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.75"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden
					>
						<path d="M7 3h7l5 5v13H7zM14 3v5h5" />
					</svg>
				</DownloadCardMedia>
				<DownloadCardText>
					<DownloadCardTitle>Q3 board deck</DownloadCardTitle>
					<DownloadCardDescription>Export to PDF and share</DownloadCardDescription>
				</DownloadCardText>
				<DownloadCardPercent />
			</DownloadCardHeader>
			<DownloadCardSteps />
			<DownloadCardProgress label="Q3 board deck export" />
			<DownloadCardStats />
		</DownloadCard>
	);
}
