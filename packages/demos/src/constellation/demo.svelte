<script lang="ts">
import { Constellation } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof Constellation>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
	<Constellation
		position="absolute"
		tone={p.tone ?? "primary"}
		speed={p.speed ?? "normal"}
		count={Number(props.count ?? 64)}
		reach={Number(props.reach ?? 170)}
	>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">Every service, one graph</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
				Trace a request across forty services without opening a single log.
			</p>
		</div>
	</Constellation>
</div>
