<script lang="ts">
import { GlassRibbons } from "@baby-ui/components/svelte/glass-ribbons";

const TONES = ["aurora", "ember", "rose", "mono"] as const;
</script>

<div class="grid w-full grid-cols-2 gap-3">
	{#each TONES as tone (tone)}
		<div class="relative h-36 overflow-hidden rounded-xl">
			<GlassRibbons {tone} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{tone}</span>
			</GlassRibbons>
		</div>
	{/each}
</div>
