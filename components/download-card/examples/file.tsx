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
	DownloadCardText,
	DownloadCardTitle,
} from "@baby-ui/components/react/download-card";

const MB = 1024 ** 2;

export default function DownloadCardFile() {
	return (
		<DownloadCard
			value={2.1 * MB}
			max={3.4 * MB}
			rate={1.2 * MB}
			className="w-full max-w-sm"
		>
			<DownloadCardContent>
				<DownloadCardHeader>
					<DownloadCardMedia />
					<DownloadCardText>
						<DownloadCardTitle>report-q3.pdf</DownloadCardTitle>
						<DownloadCardDescription>From finance.acme.com</DownloadCardDescription>
					</DownloadCardText>
					<DownloadCardPercent />
				</DownloadCardHeader>
				<DownloadCardProgress label="report-q3.pdf" />
			</DownloadCardContent>
			<DownloadCardFooter>
				<DownloadCardStats />
			</DownloadCardFooter>
		</DownloadCard>
	);
}
