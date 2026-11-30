<script lang="ts">
import { Ridgelines } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof Ridgelines>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
	<Ridgelines
		position="absolute"
		tone={p.tone ?? "primary"}
		speed={p.speed ?? "normal"}
		rows={Number(props.rows ?? 30)}
	>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">Hear the signal</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
				Live audio analysis for every stream, with no plugins to install.
			</p>
		</div>
	</Ridgelines>
</div>
