<script lang="ts">
import { FlutedGlass } from "@baby-ui/components/svelte/fluted-glass";

const FINISHES = ["smooth", "grain", "dots"] as const;
</script>

<div class="grid w-full gap-3 sm:grid-cols-3">
	{#each FINISHES as variant (variant)}
		<div class="relative h-44 overflow-hidden rounded-xl">
			<FlutedGlass {variant} interactive={false}>
				<span class="absolute bottom-2 left-3 font-medium text-foreground text-xs">{variant}</span>
			</FlutedGlass>
		</div>
	{/each}
</div>
