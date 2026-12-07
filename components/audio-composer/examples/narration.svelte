<script lang="ts">
import {
	AudioComposer,
	AudioComposerLength,
	AudioComposerLine,
	AudioComposerScript,
	AudioComposerSpeed,
	type ScriptLine,
} from "@baby-ui/components/svelte/audio-composer";
import {
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
} from "@baby-ui/components/svelte/composer";

const VOICES = [{ id: "mara", name: "Mara", hint: "Calm narrator" }];

let lines = $state<ScriptLine[]>([
	{
		id: "ad",
		voice: "mara",
		text: "Every morning starts somewhere. Ours starts with beans roasted the day before.",
		tags: [],
	},
]);
let speed = $state(0.8);
</script>

<AudioComposer variant="plain" class="w-full max-w-lg" voices={VOICES} bind:lines bind:speed>
	<AudioComposerScript>
		{#each lines as line (line.id)}
			<AudioComposerLine {line} />
		{/each}
	</AudioComposerScript>
	<ComposerFooter>
		<ComposerFooterStart>
			<AudioComposerSpeed />
			<AudioComposerLength />
		</ComposerFooterStart>
		<ComposerFooterEnd>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</AudioComposer>
