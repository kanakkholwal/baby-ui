<script lang="ts">
import { cn } from "../../lib/cn";
import { voiceOrbStyle } from "../script";
import { audioComposer } from "../variants";
import { getAudioComposer } from "./context";

/** A voice's orb: its pigment at rest, swirling while `speaking`. */
let {
	voice,
	speaking = false,
	class: classProp,
}: { voice: string; speaking?: boolean; class?: string } = $props();

const ctx = getAudioComposer("AudioComposerVoiceOrb");
const style = $derived(voiceOrbStyle(ctx.voices, voice));
</script>

<span
	data-slot="audio-composer-voice-orb"
	data-speaking={speaking}
	data-motion="explanatory"
	aria-hidden="true"
	class={cn(audioComposer().orb(), classProp)}
	style:--orb-base={style["--orb-base"]}
	style:--orb-light={style["--orb-light"]}
	style:--orb-dark={style["--orb-dark"]}
></span>
