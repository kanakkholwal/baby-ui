<script lang="ts">
import { DappledLight } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof DappledLight>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl">
	<DappledLight position="absolute" tone={p.tone ?? "mint"} speed={p.speed ?? "normal"}>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">Work from the shade</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-sm text-white/75">
				Offline-first notes that sync the moment you are back in range.
			</p>
		</div>
	</DappledLight>
</div>
