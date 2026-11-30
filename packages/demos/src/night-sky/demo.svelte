<script lang="ts">
import { NightSky } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof NightSky>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl">
	<NightSky
		position="absolute"
		variant={p.variant ?? "stars"}
		tone={p.tone ?? "primary"}
		speed={p.speed ?? "normal"}
	>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">Launch window opens at dusk</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-sm text-white/70">
				Satellite telemetry, streamed live from pad to orbit.
			</p>
		</div>
	</NightSky>
</div>
