<script lang="ts">
import { ThermalGradient } from "@baby-ui/components/svelte/thermal-gradient";

const TONES = ["infrared", "ember", "night", "mono"] as const;
</script>

<div class="grid w-full grid-cols-2 gap-3">
	{#each TONES as tone (tone)}
		<div class="relative h-36 overflow-hidden rounded-xl">
			<ThermalGradient {tone} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{tone}</span>
			</ThermalGradient>
		</div>
	{/each}
</div>
