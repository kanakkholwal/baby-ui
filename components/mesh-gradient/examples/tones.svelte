<script lang="ts">
import { MeshGradient } from "@baby-ui/components/svelte/mesh-gradient";

const TONES = ["chart", "accent", "sunset", "mono"] as const;
</script>

<div class="grid w-full grid-cols-2 gap-3">
	{#each TONES as tone (tone)}
		<div class="relative h-36 overflow-hidden rounded-xl">
			<MeshGradient {tone} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{tone}</span>
			</MeshGradient>
		</div>
	{/each}
</div>
