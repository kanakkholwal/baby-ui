<script lang="ts">
import { cn } from "../../lib/cn";
import { formatClock, scriptSeconds } from "../script";
import { audioComposer } from "../variants";
import { getAudioComposer } from "./context";

/** About how long the script runs at this speed, counting pauses. */
let { class: classProp }: { class?: string } = $props();

const ctx = getAudioComposer("AudioComposerLength");
const seconds = $derived(scriptSeconds(ctx.lines, ctx.speed, ctx.tags));
</script>

<span data-slot="audio-composer-length" class={cn(audioComposer().length(), classProp)}
	><span class="sr-only">About</span><span aria-hidden="true">~</span>{formatClock(seconds)}</span
>
