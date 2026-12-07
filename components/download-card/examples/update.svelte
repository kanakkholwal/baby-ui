<script lang="ts">
import { Button } from "@baby-ui/components/svelte/button";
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
} from "@baby-ui/components/svelte/download-card";

const STEPS: DownloadStep[] = [
	{ id: "download", label: "Download", unit: "bytes" },
	{ id: "verify", label: "Verify" },
	{ id: "install", label: "Install" },
];

let restarting = $state(false);
</script>

<DownloadCard steps={STEPS} status="done" max={86 * 1024 ** 2} class="w-full max-w-sm">
	<DownloadCardContent>
		<DownloadCardHeader>
			<DownloadCardMedia />
			<DownloadCardText>
				<DownloadCardTitle>Acme Desktop 5.2</DownloadCardTitle>
				<DownloadCardDescription>5.1.4 → 5.2.0 · ready on restart</DownloadCardDescription>
			</DownloadCardText>
		</DownloadCardHeader>
		<DownloadCardSteps />
		<DownloadCardProgress label="Acme Desktop 5.2 update" />
	</DownloadCardContent>
	<DownloadCardFooter>
		<DownloadCardStats />
		<Button size="sm" loading={restarting} loadingLabel="Restarting…" onclick={() => (restarting = true)}>
			Restart to update
		</Button>
	</DownloadCardFooter>
</DownloadCard>
