<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { diffTable } from "../variants";

/** The inset table with its column headings; DiffTableRow children fill the body. */
let {
	children,
	class: classProp,
	...rest
}: { children?: Snippet; class?: string } & HTMLAttributes<HTMLDivElement> = $props();

const s = diffTable();
</script>

<div {...rest} data-slot="diff-table-content" class={cn(s.body(), classProp)}>
	<table class={s.table()}>
		<thead>
			<tr>
				<th class={s.head()}><span class="sr-only">Change</span></th>
				<th class={s.head()}>Field</th>
				<th class={cn(s.head(), s.category())}>Category</th>
				<th class={cn(s.head(), s.detail())}>Detail</th>
				<th class={s.head()}><span class="sr-only">Include</span></th>
			</tr>
		</thead>
		<tbody>{@render children?.()}</tbody>
	</table>
</div>
