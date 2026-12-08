<script lang="ts">
import {
	AudioComposer,
	AudioComposerAddLine,
	AudioComposerLength,
	AudioComposerLine,
	AudioComposerScript,
	type AudioVoice,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
	type ScriptLine,
} from "@baby-ui/svelte";

let {
	voices,
	generate,
}: {
	voices: AudioVoice[];
	generate: (lines: ScriptLine[], options: { speed: number }) => void;
} = $props();

// svelte-ignore state_referenced_locally -- seeds the first line once
let lines = $state<ScriptLine[]>([
	{ id: "1", voice: voices[0]?.id ?? "", text: "", tags: [] },
]);
</script>

<AudioComposer {voices} bind:lines onGenerate={generate}>
	<AudioComposerScript>
		{#each lines as line (line.id)}
			<AudioComposerLine {line} />
		{/each}
	</AudioComposerScript>
	<ComposerFooter>
		<ComposerFooterStart>
			<AudioComposerAddLine />
			<AudioComposerLength />
		</ComposerFooterStart>
		<ComposerFooterEnd>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</AudioComposer>
