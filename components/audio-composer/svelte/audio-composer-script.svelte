<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLOlAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { audioComposer } from "../variants";
import { getAudioComposer } from "./context";

/** The ordered lines of the script. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLOlAttributes = $props();

const ctx = getAudioComposer("AudioComposerScript");
</script>

<ol {...rest} data-slot="audio-composer-script" aria-label="Script" class={cn(audioComposer({ variant: ctx.variant }).script(), classProp)}>
	{@render children?.()}
</ol>
