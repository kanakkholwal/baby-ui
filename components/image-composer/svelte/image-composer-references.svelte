<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { imageComposer } from "../variants";
import { getImageComposer } from "./context";

/** The rail above the prompt; it scrolls sideways once the references outgrow it. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLUListElement> = $props();

const ctx = getImageComposer("ImageComposerReferences");
</script>

<ul
	{...rest}
	data-slot="image-composer-references"
	aria-label="References"
	class={cn(imageComposer({ variant: ctx.variant }).rail(), classProp)}
>
	{@render children?.()}
</ul>
