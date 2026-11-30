<script lang="ts">
import { HorizonGrid } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof HorizonGrid>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
	<HorizonGrid
		position="absolute"
		tone={p.tone ?? "primary"}
		speed={p.speed ?? "normal"}
		horizon={Number(props.horizon ?? 0.44)}
	>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">The road is already built</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
				Routing, caching and edge functions, configured before your first deploy.
			</p>
		</div>
	</HorizonGrid>
</div>
