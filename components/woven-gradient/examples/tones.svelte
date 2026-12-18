<script lang="ts">
import { WovenGradient } from "@baby-ui/components/svelte/woven-gradient";

const TONES = ["indigo", "wine", "moss", "mono"] as const;
</script>

<div class="grid w-full grid-cols-2 gap-3">
	{#each TONES as tone (tone)}
		<div class="relative h-36 overflow-hidden rounded-xl">
			<WovenGradient {tone} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{tone}</span>
			</WovenGradient>
		</div>
	{/each}
</div>
