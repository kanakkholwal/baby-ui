<script lang="ts">
import type { ComponentProps } from "svelte";
import Collapsible from "../../collapsible/svelte/collapsible.svelte";
import { cn } from "../../lib/cn";
import { traceContext } from "./context";

/** A line that opens its detail; bind `open`, or leave it to the trigger. */
let {
	open = $bindable(false),
	class: classProp,
	...rest
}: ComponentProps<typeof Collapsible> = $props();
const ctx = traceContext();
const styles = $derived(ctx.styles);
</script>

<Collapsible bind:open data-slot="trace-collapsible" class={cn(styles.collapsible(), classProp)} {...rest} />
