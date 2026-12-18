<script lang="ts">
import { GlassRibbons } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof GlassRibbons>>(props));
</script>

<div class="relative h-80 w-full max-w-2xl overflow-hidden rounded-xl">
	<GlassRibbons
		variant={p.variant ?? "smooth"}
		tone={p.tone ?? "aurora"}
		speed={p.speed ?? "normal"}
		intensity={Number(props.intensity ?? 1)}
		interactive={props.interactive !== false}
	>
		<div class="grid size-full place-items-center">
			<p class="font-semibold text-2xl text-foreground">Built on baby ui</p>
		</div>
	</GlassRibbons>
</div>
