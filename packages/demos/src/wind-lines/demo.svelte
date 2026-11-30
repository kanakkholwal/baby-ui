<script lang="ts">
import { WindLines } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof WindLines>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
	<WindLines
		position="absolute"
		tone={p.tone ?? "primary"}
		speed={p.speed ?? "normal"}
		lanes={Number(props.lanes ?? 15)}
	>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">
				Forecasts that move with the weather
			</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
				Hourly wind, rain and pressure for any coordinate on the map.
			</p>
		</div>
	</WindLines>
</div>
