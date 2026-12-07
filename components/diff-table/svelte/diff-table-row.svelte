<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import Badge from "../../badge/svelte/badge.svelte";
import Checkbox from "../../checkbox/svelte/checkbox.svelte";
import { cn } from "../../lib/cn";
import { DIFF_SIGN, type DiffRow, isDiffRowIncluded } from "../diff";
import { diffRow } from "../variants";
import { getDiffTable } from "./context";

let {
	row,
	class: classProp,
	...rest
}: { row: DiffRow; class?: string } & Omit<
	HTMLAttributes<HTMLTableRowElement>,
	"onclick"
> = $props();

const table = getDiffTable("DiffTableRow");
const on = $derived(isDiffRowIncluded(row, table.included));
const r = $derived(diffRow({ change: row.change, included: on, locked: table.accepted }));
const index = $derived(
	Math.max(
		table.rows.findIndex((entry) => entry.key === row.key),
		0,
	),
);

// The checkbox handles its own clicks; the rest of the row is a larger pointer target.
function onclick(event: MouseEvent) {
	if (table.accepted || (event.target as Element).closest("[data-slot=checkbox]")) return;
	table.setRow(row, !on);
}
</script>

<tr
	{...rest}
	data-slot="diff-table-row"
	data-change={row.change}
	data-included={on}
	class={cn(r.row(), classProp)}
	style:animation-delay="calc(var(--stagger-step) * {index})"
	{onclick}
>
	<td class={r.sign()}><span aria-hidden="true">{DIFF_SIGN[row.change]}</span><span class="sr-only">{row.change}</span></td>
	<td class={r.label()}>{row.label}</td>
	<td class={r.category()}><Badge variant="outline" size="sm">{row.category}</Badge></td>
	<td class={r.detail()}>{row.detail}</td>
	<td class={r.check()}>
		<Checkbox
			size="sm"
			checked={on}
			disabled={table.accepted}
			aria-label="Include {row.label}"
			onCheckedChange={(next) => table.setRow(row, next)}
		/>
	</td>
</tr>
