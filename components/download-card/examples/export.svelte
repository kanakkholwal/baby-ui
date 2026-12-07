<script lang="ts">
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
} from "@baby-ui/components/svelte/download-card";

const STEPS: DownloadStep[] = [
	{ id: "render", label: "Render", unit: "count", noun: "page" },
	{ id: "compress", label: "Compress" },
	{ id: "upload", label: "Upload", unit: "bytes" },
];
</script>

<DownloadCard steps={STEPS} step="render" value={12} max={40} rate={3} variant="card" class="w-full max-w-sm">
	<DownloadCardHeader>
		<DownloadCardMedia>
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
