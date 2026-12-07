<script lang="ts">
import {
	AudioComposer,
	AudioComposerAddLine,
	AudioComposerLength,
	AudioComposerLine,
	AudioComposerScript,
	AudioComposerSpeed,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerModelContent,
	ComposerModelGroup,
	ComposerModelItem,
	ComposerModelLabel,
	ComposerModelPicker,
	ComposerModelTrigger,
	type ComposerStatus,
	ComposerSubmit,
	type ScriptLine,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { AUDIO_MODELS, AUDIO_SCRIPT, AUDIO_VOICES } from "../data/audio-composer";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof AudioComposer>>(props));

// The run the demo plays after Generate; the composer only renders the status it is given.
const SCRIPT: [ComposerStatus, number][] = [
	["sending", 400],
	["thinking", 900],
	["streaming", 2200],
];

let lines = $state<ScriptLine[]>(AUDIO_SCRIPT);
let model = $state(AUDIO_MODELS[0].value);
let status = $state<ComposerStatus>("idle");
let playing = $state<string>();
let timers: ReturnType<typeof setTimeout>[] = [];

function clear() {
	for (const id of timers) clearTimeout(id);
	timers = [];
}
$effect(() => clear);

// A preview lasts about as long as the line would read.
$effect(() => {
	if (!playing) return;
	const words = lines.find((line) => line.id === playing)?.text.split(/\s+/).length ?? 0;
	const id = setTimeout(() => (playing = undefined), Math.max(1200, words * 380));
	return () => clearTimeout(id);
});

function generate() {
	clear();
	playing = undefined;
	let at = 0;
	for (const [next, ms] of SCRIPT) {
		timers.push(setTimeout(() => (status = next), at));
		at += ms;
	}
	timers.push(setTimeout(() => (status = "idle"), at));
}
</script>

<AudioComposer
	class="w-full max-w-xl"
	voices={AUDIO_VOICES}
	bind:lines
	{playing}
	onPreview={(line) => (playing = line.id)}
	onStopPreview={() => (playing = undefined)}
	{status}
	onGenerate={generate}
	onStop={() => {
		clear();
		status = "idle";
	}}
	variant={p.variant}
>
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
			<ComposerModelPicker>
				<ComposerModelTrigger>{AUDIO_MODELS.find((entry) => entry.value === model)?.name}</ComposerModelTrigger>
				<ComposerModelContent>
					<ComposerModelLabel>Voice models</ComposerModelLabel>
					<ComposerModelGroup bind:value={model}>
						{#each AUDIO_MODELS as entry (entry.value)}
							<ComposerModelItem value={entry.value} label={entry.name} />
						{/each}
					</ComposerModelGroup>
				</ComposerModelContent>
			</ComposerModelPicker>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</AudioComposer>
