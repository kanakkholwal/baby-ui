<script lang="ts">
import type { ComposerStatus, ComposerVariant } from "@baby-ui/svelte";
import Example from "./usage.svelte";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const VARIANTS: ComposerVariant[] = ["framed", "plain", "bare", "split"];
const variant = $derived(VARIANTS.find((v) => v === props.variant));
const STATUSES: ComposerStatus[] = ["idle", "sending", "thinking", "streaming", "error"];
// "auto" plays the scripted reply after a send; any other value pins the status.
const forced = $derived(STATUSES.find((status) => status === props.status));
</script>

<Example status={forced} {variant} />
