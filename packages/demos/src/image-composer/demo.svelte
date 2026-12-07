<script lang="ts">
import {
	ComposerContent,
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
	ImageComposer,
	ImageComposerAddReference,
	ImageComposerAspect,
	ImageComposerCount,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
	imageReferenceTrigger,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { IMAGE_MODELS, IMAGE_PROMPT, IMAGE_REFERENCES } from "../data/image-composer";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof ImageComposer>>(props));

// The run the demo plays after Generate; the composer only renders the status it is given.
const SCRIPT: [ComposerStatus, number][] = [
	["sending", 500],
	["thinking", 1200],
	["streaming", 2400],
];

let value = $state(IMAGE_PROMPT);
let references = $state<ImageReference[]>(IMAGE_REFERENCES);
let aspect = $state("16:9");
let count = $state(4);
let model = $state(IMAGE_MODELS[0].value);
let status = $state<ComposerStatus>("idle");
let timers: ReturnType<typeof setTimeout>[] = [];

function clear() {
	for (const id of timers) clearTimeout(id);
	timers = [];
}
$effect(() => clear);

// Uploads climb one step at a time until every reference has landed.
const uploading = $derived(references.some((entry) => entry.progress !== undefined));
$effect(() => {
	if (!uploading) return;
	void references;
	const id = setTimeout(() => {
		references = references.map((entry) =>
			entry.progress === undefined
				? entry
				: { ...entry, progress: entry.progress >= 100 ? undefined : entry.progress + 25 },
		);
	}, 260);
	return () => clearTimeout(id);
});

function generate() {
	clear();
	let at = 0;
	for (const [next, ms] of SCRIPT) {
		timers.push(setTimeout(() => (status = next), at));
		at += ms;
	}
	timers.push(setTimeout(() => (status = "idle"), at));
}

function add(files: File[]) {
	references = [
		...references,
		...files.map((file, index) => ({
			id: `${file.name}-${Date.now()}-${index}`,
			src: URL.createObjectURL(file),
			alt: file.name,
			role: "style",
			progress: 0,
		})),
	];
}
</script>

<ImageComposer
	class="w-full max-w-xl"
	bind:value
	bind:references
	bind:aspect
	bind:count
	onAddReferences={add}
	{status}
	onGenerate={generate}
	onStop={() => {
		clear();
		status = "idle";
	}}
	variant={p.variant}
>
	<ImageComposerReferences>
		{#each references as reference (reference.id)}
			<ImageComposerReference {reference} />
		{/each}
		<ImageComposerAddReference />
	</ImageComposerReferences>
	<ComposerContent
				placeholder="Describe the picture; type @ to point at a reference"
				label="Image prompt"
				triggers={[imageReferenceTrigger(references)]}
			/>
	<ComposerFooter>
		<ComposerFooterStart>
			<ImageComposerAspect />
			<ImageComposerCount />
		</ComposerFooterStart>
		<ComposerFooterEnd>
			<ComposerModelPicker>
				<ComposerModelTrigger>{IMAGE_MODELS.find((entry) => entry.value === model)?.name}</ComposerModelTrigger>
				<ComposerModelContent>
					<ComposerModelLabel>Image models</ComposerModelLabel>
					<ComposerModelGroup bind:value={model}>
						{#each IMAGE_MODELS as entry (entry.value)}
							<ComposerModelItem value={entry.value} label={entry.name} />
						{/each}
					</ComposerModelGroup>
				</ComposerModelContent>
			</ComposerModelPicker>
			<ComposerSubmit sendLabel="Generate" />
		</ComposerFooterEnd>
	</ComposerFooter>
</ImageComposer>
