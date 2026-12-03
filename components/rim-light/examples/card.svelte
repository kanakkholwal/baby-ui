<script lang="ts">
import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/svelte/rim-light";
</script>

<RimLight radius={16} class="bg-card w-full max-w-xs">
	<RimLightBeam tone="primary" arc={160} speed={6} taper={0.5} />
	<RimLightContent class="flex flex-col gap-1 p-5">
		<span class="font-medium text-sm">Indexing repository</span>
		<span class="text-muted-foreground text-sm">Reading 1,204 files</span>
	</RimLightContent>
</RimLight>
