<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import Button from "../../button/svelte/button.svelte";
import { cn } from "../../lib/cn";
import { fileCount } from "../core";
import { fileUpload } from "../variants";
import { fileUploadState } from "./context";

let {
	onClear,
	class: classProp,
	...rest
}: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
	/** Shows Clear all; empty the files you track in it. */
	onClear?: () => void;
} = $props();

const ctx = fileUploadState("FileUploadListHeader");
</script>

{#if ctx.files.length}
	<div
		data-slot="file-upload-list-header"
		class={cn(fileUpload({ variant: ctx.variant, size: ctx.size }).listHeader(), classProp)}
		{...rest}
	>
		<span aria-hidden="true">{fileCount(ctx.files.length, ctx.labels)}</span>
		{#if onClear}
			<Button variant="outline" size="xs" roundness="full" onclick={() => onClear?.()}>{ctx.labels.clear}</Button>
		{/if}
	</div>
{/if}
