<script lang="ts">
import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	type ComposerStatus,
	ComposerSubmit,
} from "@baby-ui/components/svelte/composer";
import {
	ImageComposer,
	ImageComposerAspect,
	ImageComposerCount,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
} from "@baby-ui/components/svelte/image-composer";

let references = $state<ImageReference[]>([
	{
		id: "inbox",
		src: "/demos/mail2-light.png",
		alt: "Inbox screenshot",
		role: "subject",
	},
]);
let status = $state<ComposerStatus>("streaming");
let value = $state("The inbox floating over a calm gradient, product photography");
</script>

<ImageComposer
	class="w-full max-w-xl"
	{status}
	onStop={() => (status = "idle")}
	onGenerate={() => (status = "streaming")}
	bind:references
	bind:value
>
	<ImageComposerReferences>
		{#each references as reference (reference.id)}
			<ImageComposerReference {reference} />
		{/each}
	</ImageComposerReferences>
	<ComposerContent />
	<ComposerFooter>
		<ComposerFooterStart>
			<ImageComposerAspect />
			<ImageComposerCount />
		</ComposerFooterStart>
		<ComposerFooterEnd>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</ImageComposer>
