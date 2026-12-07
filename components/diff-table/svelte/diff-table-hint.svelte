<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { diffTable } from "../variants";
import { getDiffTable } from "./context";

/** Hidden once the edit is applied. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLSpanElement> = $props();

const table = getDiffTable("DiffTableHint");
</script>

{#if !table.accepted}
	<span {...rest} data-slot="diff-table-hint" class={cn(diffTable().hint(), classProp)}>
		{@render children?.()}
	</span>
{/if}
