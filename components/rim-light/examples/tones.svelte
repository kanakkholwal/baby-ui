<script lang="ts">
import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/svelte/rim-light";

const TONES = ["iridescent", "primary"] as const;
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	{#each TONES as tone (tone)}
		<RimLight class="bg-card">
			<RimLightBeam {tone} />
			<RimLightContent class="flex h-12 items-center px-5 text-sm">{tone}</RimLightContent>
		</RimLight>
	{/each}
</div>
