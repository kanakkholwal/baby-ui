<script lang="ts">
import type { ComponentProps, Snippet } from "svelte";
import Composer from "../../composer/svelte/composer.svelte";
import {
	IMAGE_ASPECTS,
	IMAGE_COUNTS,
	IMAGE_REFERENCE_ROLES,
	type ImageAspect,
	type ImageReference,
	type ImageReferenceRole,
	type ImageRequest,
} from "../options";
import type { ImageComposerVariant } from "../variants";
import { setImageComposer } from "./context";

/** Composer for image agents: role-tagged references over the prompt, shape, count, model and generate. */
let {
	value = $bindable(""),
	references = $bindable([]),
	onReferencesChange,
	onAddReferences,
	roles = IMAGE_REFERENCE_ROLES,
	aspects = IMAGE_ASPECTS,
	aspect = $bindable(aspects[0]?.value ?? "1:1"),
	onAspectChange,
	counts = IMAGE_COUNTS,
	count = $bindable(counts[0] ?? 1),
	onCountChange,
	onGenerate,
	status = "idle",
	variant = "framed",
	children,
	...rest
}: Omit<
	ComponentProps<typeof Composer>,
	"onSubmit" | "variant" | "onAttach" | "value"
> & {
	/** The prompt; bindable. */
	value?: string;
	/** Reference pictures with their roles; bindable. */
	references?: ImageReference[];
	onReferencesChange?: (references: ImageReference[]) => void;
	/** Files picked, dropped or pasted; upload them and add references. Leave it out to hide Add. */
	onAddReferences?: (files: File[]) => void;
	/** What a reference can steer. Defaults to style, subject, pose and palette. */
	roles?: ImageReferenceRole[];
	/** Bindable. */
	aspect?: string;
	onAspectChange?: (aspect: string) => void;
	aspects?: ImageAspect[];
	/** Bindable. */
	count?: number;
	onCountChange?: (count: number) => void;
	counts?: number[];
	/** The trimmed prompt with everything the agent needs to draw it. */
	onGenerate?: (prompt: string, request: ImageRequest) => void;
	variant?: ImageComposerVariant;
	children?: Snippet;
} = $props();

const busy = $derived(
	status === "sending" || status === "thinking" || status === "streaming",
);

setImageComposer({
	get references() {
		return references;
	},
	set references(next) {
		references = next;
		onReferencesChange?.(next);
	},
	get roles() {
		return roles;
	},
	get onAddReferences() {
		return onAddReferences;
	},
	get aspect() {
		return aspect;
	},
	set aspect(next) {
		aspect = next;
		onAspectChange?.(next);
	},
	get aspects() {
		return aspects;
	},
	get count() {
		return count;
	},
	set count(next) {
		count = next;
		onCountChange?.(next);
	},
	get counts() {
		return counts;
	},
	get busy() {
		return busy;
	},
	get variant() {
		return variant;
	},
});
</script>

<Composer
	{...rest}
	bind:value
	data-image-composer=""
	{status}
	{variant}
	clearOnSubmit={rest.clearOnSubmit ?? false}
	onAttach={onAddReferences}
	onSubmit={(prompt, { mentions }) => onGenerate?.(prompt, { references, aspect, count, mentions })}
>
	{@render children?.()}
</Composer>
