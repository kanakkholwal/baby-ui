<script lang="ts">
import type { ConversationSize, ConversationVariant } from "@baby-ui/svelte";
import Example from "./usage.svelte";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const VARIANTS: ConversationVariant[] = ["framed", "plain"];
const SIZES: ConversationSize[] = ["sm", "default", "full"];
const variant = $derived(VARIANTS.find((v) => v === props.variant));
const size = $derived(SIZES.find((s) => s === props.size));
</script>

<Example {variant} {size} />
