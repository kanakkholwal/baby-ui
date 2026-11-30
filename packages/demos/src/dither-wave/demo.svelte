<script lang="ts">
import { DitherWave } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof DitherWave>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
	<DitherWave position="absolute" tone={p.tone ?? "primary"} speed={p.speed ?? "normal"}>
		<div class="flex flex-col items-center px-6 pt-16 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight sm:text-5xl">
				Ship on the next tide
			</h2>
			<p class="mt-4 max-w-sm text-pretty text-sm opacity-85">
				Preview deploys for every branch, promoted to production with one click.
			</p>
		</div>
	</DitherWave>
</div>
