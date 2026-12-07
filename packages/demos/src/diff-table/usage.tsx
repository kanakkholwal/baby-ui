"use client";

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
} from "@baby-ui/react";

export function Example({ rows }: { rows: DiffRow[] }) {
	return (
		<DiffTable rows={rows}>
			<DiffTableHeader>
				<DiffTableTitle>Proposed changes</DiffTableTitle>
				<DiffTableCounts />
			</DiffTableHeader>
			<DiffTableContent>
				{rows.map((row) => (
					<DiffTableRow key={row.key} row={row} />
				))}
			</DiffTableContent>
			<DiffTableFooter>
				<DiffTableApply />
			</DiffTableFooter>
		</DiffTable>
	);
}
