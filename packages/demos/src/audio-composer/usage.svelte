<script lang="ts">
import {
	AudioComposer,
	AudioComposerDuration,
	AudioComposerStyle,
	AudioComposerTools,
	ComposerContent,
	ComposerFooter,
	ComposerFooterStart,
	ComposerSubmit,
} from "@baby-ui/svelte";
</script>

<AudioComposer
	presets={["Cinematic", "Lo-fi", "Ambient"]}
	onSubmit={(prompt, { duration, preset }) => console.log(prompt, duration, preset)}
>
	<ComposerContent placeholder="Describe the sound you want" />
	<ComposerFooter>
		<ComposerFooterStart>
			<AudioComposerDuration />
			<AudioComposerStyle />
		</ComposerFooterStart>
		<AudioComposerTools>
			<ComposerSubmit />
		</AudioComposerTools>
	</ComposerFooter>
</AudioComposer>
