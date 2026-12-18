<script lang="ts">
import { Button } from "@baby-ui/components/svelte/button";
import { FlutedGlass } from "@baby-ui/components/svelte/fluted-glass";
</script>

<div class="relative h-96 w-full overflow-hidden rounded-2xl">
	<FlutedGlass>
		<div class="flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
			<h2 class="max-w-md text-balance font-semibold text-3xl text-foreground tracking-tight">
				Ship the release notes your team actually reads
			</h2>
			<Button>Start writing</Button>
		</div>
	</FlutedGlass>
</div>
