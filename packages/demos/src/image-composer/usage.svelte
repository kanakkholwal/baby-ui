<script lang="ts">
import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
	ImageComposer,
	ImageComposerAddReference,
	ImageComposerAspect,
	ImageComposerCount,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
	type ImageRequest,
} from "@baby-ui/svelte";

let {
	upload,
	generate,
}: {
	upload: (files: File[]) => Promise<ImageReference[]>;
	generate: (prompt: string, request: ImageRequest) => void;
} = $props();

let references = $state<ImageReference[]>([]);
</script>

<ImageComposer
	bind:references
	onAddReferences={async (files) => (references = [...references, ...(await upload(files))])}
	onGenerate={generate}
>
	<ImageComposerReferences>
		{#each references as reference (reference.id)}
			<ImageComposerReference {reference} />
		{/each}
		<ImageComposerAddReference />
	</ImageComposerReferences>
	<ComposerContent placeholder="Describe the picture…" />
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
