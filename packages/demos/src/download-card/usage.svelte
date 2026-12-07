<script lang="ts">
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
} from "@baby-ui/svelte";

let {
	received,
	total,
	rate,
	onCancel,
}: { received: number; total: number; rate: number; onCancel: () => void } = $props();
</script>

<DownloadCard value={received} max={total} {rate}>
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
			<DownloadCardCancel {onCancel} />
		</DownloadCardActions>
	</DownloadCardFooter>
</DownloadCard>
