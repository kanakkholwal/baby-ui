<script lang="ts">
import {
	AudioComposer,
	AudioComposerAddLine,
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

const VOICES = [
	{ id: "guard", name: "Guard", hint: "Gruff, tired" },
	{ id: "thief", name: "Thief", hint: "Sly, quick" },
];

const TAGS = [
	{ id: "growls", label: "growls", hint: "Low and rough" },
	{ id: "smirks", label: "smirks", hint: "A smile you can hear" },
	{ id: "beat", label: "beat", hint: "Two seconds of silence", seconds: 2 },
];

let lines = $state<ScriptLine[]>([
	{
		id: "a",
		voice: "guard",
		text: "Halt. Nobody crosses the bridge after dark.",
		tags: [],
	},
	{ id: "b", voice: "thief", text: "Then it is a good thing I came at dusk.", tags: [] },
]);
</script>

<AudioComposer class="w-full max-w-xl" voices={VOICES} tags={TAGS} bind:lines>
	<AudioComposerScript>
		{#each lines as line (line.id)}
			<AudioComposerLine {line} />
		{/each}
	</AudioComposerScript>
	<ComposerFooter>
		<ComposerFooterStart>
			<AudioComposerAddLine />
			<AudioComposerSpeed />
			<AudioComposerLength />
		</ComposerFooterStart>
		<ComposerFooterEnd>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</AudioComposer>
