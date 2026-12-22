<script lang="ts">
import { ComparisonTable } from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import {
	DEVICE_COLUMNS,
	DEVICE_SECTIONS,
	PRODUCT_COLUMNS,
	PRODUCT_SECTIONS,
} from "../data/comparison";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof ComparisonTable>>(props));
const devices = $derived(props.sample !== "products");
</script>

{#key devices}
	<ComparisonTable
		variant={p.variant}
		title={devices ? "Pick the Nimbus that fits" : "How Relay compares"}
		description={devices ? "Turn on differences only to see where they part ways." : "The same work, fewer tools."}
		columns={devices ? DEVICE_COLUMNS : PRODUCT_COLUMNS}
		sections={devices ? DEVICE_SECTIONS : PRODUCT_SECTIONS}
		footnote="Battery life measured on local video playback at 150 nits."
		locale="en-US"
	/>
{/key}
