<script lang="ts">
import {
	type DiffRow,
	DiffTable,
	DiffTableApply,
	DiffTableContent,
	DiffTableCounts,
	DiffTableFooter,
	DiffTableHeader,
	DiffTableHint,
	DiffTableRow,
	DiffTableTitle,
} from "@baby-ui/svelte";

let { props = {} }: { props?: Record<string, unknown> } = $props();

const ROWS: DiffRow[] = [
	{
		key: "rocky",
		label: "Rocky Road",
		category: "Classic",
		detail: "aurora-scoops",
		change: "removed",
	},
	{
		key: "bubblegum",
		label: "Bubblegum",
		category: "Retro",
		detail: "kumo-creamery",
		change: "removed",
	},
	{
		key: "pistachio",
		label: "Pistachio",
		category: "Seasonal",
		detail: "maple-orbit",
		change: "added",
	},
];
</script>

<DiffTable rows={ROWS} class="max-w-md">
	<DiffTableHeader>
		<DiffTableTitle>Proposed changes</DiffTableTitle>
		<DiffTableCounts />
	</DiffTableHeader>
	<DiffTableContent>
		{#each ROWS as row (row.key)}
			<DiffTableRow {row} />
		{/each}
	</DiffTableContent>
	<DiffTableFooter>
		<DiffTableHint>Uncheck a row to leave it out</DiffTableHint>
		<DiffTableApply />
	</DiffTableFooter>
</DiffTable>
