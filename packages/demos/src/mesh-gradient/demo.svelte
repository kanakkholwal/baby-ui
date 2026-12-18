<script lang="ts">
import { MeshGradient } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof MeshGradient>>(props));
</script>

<div class="relative h-80 w-full max-w-2xl overflow-hidden rounded-xl">
	<MeshGradient
		variant={p.variant ?? "smooth"}
		tone={p.tone ?? "chart"}
		speed={p.speed ?? "normal"}
		intensity={Number(props.intensity ?? 1)}
		interactive={props.interactive !== false}
	>
		<div class="grid size-full place-items-center">
			<p class="font-semibold text-2xl text-foreground">Built on baby ui</p>
		</div>
	</MeshGradient>
</div>
