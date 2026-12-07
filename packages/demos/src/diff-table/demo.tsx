"use client";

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
} from "@baby-ui/react";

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

export function DiffTableDemo() {
	return (
		<DiffTable rows={ROWS} className="max-w-md">
			<DiffTableHeader>
				<DiffTableTitle>Proposed changes</DiffTableTitle>
				<DiffTableCounts />
			</DiffTableHeader>
			<DiffTableContent>
				{ROWS.map((row) => (
					<DiffTableRow key={row.key} row={row} />
				))}
			</DiffTableContent>
			<DiffTableFooter>
				<DiffTableHint>Uncheck a row to leave it out</DiffTableHint>
				<DiffTableApply />
			</DiffTableFooter>
		</DiffTable>
	);
}
