"use client";

import {
	DownloadCard,
	DownloadCardActions,
	DownloadCardCancel,
	DownloadCardContent,
	DownloadCardFooter,
	DownloadCardHeader,
	DownloadCardMedia,
	DownloadCardProgress,
	DownloadCardStats,
	DownloadCardText,
	DownloadCardTitle,
} from "@baby-ui/react";

export function Example({
	received,
	total,
	rate,
	onCancel,
}: {
	received: number;
	total: number;
	rate: number;
	onCancel: () => void;
}) {
	return (
		<DownloadCard value={received} max={total} rate={rate}>
			<DownloadCardContent>
				<DownloadCardHeader>
					<DownloadCardMedia />
					<DownloadCardText>
						<DownloadCardTitle>report-q3.pdf</DownloadCardTitle>
					</DownloadCardText>
				</DownloadCardHeader>
				<DownloadCardProgress label="report-q3.pdf" />
			</DownloadCardContent>
			<DownloadCardFooter>
				<DownloadCardStats />
				<DownloadCardActions>
					<DownloadCardCancel onCancel={onCancel} />
				</DownloadCardActions>
			</DownloadCardFooter>
		</DownloadCard>
	);
}
