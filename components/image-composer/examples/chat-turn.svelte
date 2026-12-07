<script lang="ts">
import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
} from "@baby-ui/components/svelte/composer";
import {
	ImageComposer,
	ImageComposerAddReference,
	ImageComposerAspect,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
} from "@baby-ui/components/svelte/image-composer";

let references = $state<ImageReference[]>([]);
</script>

<ImageComposer
	variant="plain"
	class="w-full max-w-lg"
	bind:references
	onAddReferences={(files) =>
		(references = [
			...references,
			...files.map((file) => ({
				id: `${file.name}-${file.lastModified}`,
				src: URL.createObjectURL(file),
				alt: file.name,
				role: "subject",
			})),
		])}
>
	<ImageComposerReferences>
		{#each references as reference (reference.id)}
			<ImageComposerReference {reference} />
		{/each}
		<ImageComposerAddReference />
	</ImageComposerReferences>
	<ComposerContent placeholder="Ask for a picture…" />
	<ComposerFooter>
		<ComposerFooterStart>
			<ImageComposerAspect />
		</ComposerFooterStart>
		<ComposerFooterEnd>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</ImageComposer>
