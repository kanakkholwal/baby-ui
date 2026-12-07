<script lang="ts">
import {
	type DiffRow,
	DiffTable,
	DiffTableApply,
	DiffTableContent,
	DiffTableCounts,
	DiffTableFooter,
	DiffTableHeader,
	DiffTableRow,
	DiffTableTitle,
} from "@baby-ui/svelte";

let { rows }: { rows: DiffRow[] } = $props();
</script>

<DiffTable {rows}>
	<DiffTableHeader>
		<DiffTableTitle>Proposed changes</DiffTableTitle>
		<DiffTableCounts />
	</DiffTableHeader>
	<DiffTableContent>
		{#each rows as row (row.key)}
			<DiffTableRow {row} />
		{/each}
	</DiffTableContent>
	<DiffTableFooter>
		<DiffTableApply />
	</DiffTableFooter>
</DiffTable>
