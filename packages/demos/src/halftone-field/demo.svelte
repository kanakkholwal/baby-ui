<script lang="ts">
import { HalftoneField } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof HalftoneField>>(props));
</script>

<div class="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
	<HalftoneField
		position="absolute"
		variant={p.variant ?? "ripple"}
		tone={p.tone ?? "primary"}
		speed={p.speed ?? "normal"}
		cells={props.cells === undefined ? undefined : Number(props.cells)}
	>
		<div class="px-6 text-center">
			<h2 class="text-balance font-medium text-4xl tracking-tight">
				Print-ready from the first draft
			</h2>
			<p class="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
				Colour profiles, bleed and crop marks handled before you export.
			</p>
		</div>
	</HalftoneField>
</div>
