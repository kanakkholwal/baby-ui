<script lang="ts">
import { RimLight, RimLightBeam, RimLightContent, ShimmerText } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof RimLight>>(props));
const b = $derived(controlProps<ComponentProps<typeof RimLightBeam>>(props));
const active = $derived(p.active ?? true);
</script>

<RimLight {active} variant={p.variant} class="w-full max-w-md">
	<RimLightBeam
		tone={b.tone}
		speed={Number(props.speed ?? 4.5)}
		arc={Number(props.arc ?? 120)}
		line={Number(props.line ?? 2.5)}
		bloom={Number(props.bloom ?? 16)}
		bloomStrength={Number(props.bloomStrength ?? 0.3)}
		intensity={Number(props.intensity ?? 0.7)}
		taper={Number(props.taper ?? 0)}
		reverse={b.reverse ?? false}
	/>
	<RimLightContent class="flex h-13 items-center px-5 text-sm">
		{#if active}
			<ShimmerText text="Agent is working..." />
		{:else}
			<span class="text-muted-foreground">Ask the agent to do something...</span>
		{/if}
	</RimLightContent>
</RimLight>
