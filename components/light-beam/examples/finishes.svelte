<script lang="ts">
import { LightBeam } from "@baby-ui/components/svelte/light-beam";

const FINISHES = ["smooth", "grain", "dots"] as const;
</script>

<div class="grid w-full gap-3 sm:grid-cols-3">
	{#each FINISHES as variant (variant)}
		<div class="relative h-44 overflow-hidden rounded-xl">
			<LightBeam {variant} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{variant}</span>
			</LightBeam>
		</div>
	{/each}
</div>
