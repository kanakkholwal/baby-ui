<script lang="ts">
import { LightBeam } from "@baby-ui/components/svelte/light-beam";

const TONES = ["ice", "solar", "violet", "mono"] as const;
</script>

<div class="grid w-full grid-cols-2 gap-3">
	{#each TONES as tone (tone)}
		<div class="relative h-36 overflow-hidden rounded-xl">
			<LightBeam {tone} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{tone}</span>
			</LightBeam>
		</div>
	{/each}
</div>
