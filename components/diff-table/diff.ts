import type { DiffRowChange } from "./variants";

export type DiffRow = {
	key: string;
	label: string;
	category: string;
	detail: string;
	change: DiffRowChange;
	/** Starting state when the table owns the map; defaults to included. */
	included?: boolean;
};

export const DIFF_SIGN: Record<DiffRowChange, string> = { removed: "−", added: "+" };

export const isDiffRowIncluded = (
	row: DiffRow,
	map: Record<string, boolean> | undefined,
) => map?.[row.key] ?? row.included ?? true;

export const seedDiffIncluded = (rows: DiffRow[]) =>
	Object.fromEntries(rows.map((row) => [row.key, row.included ?? true]));

export function diffSummary(rows: DiffRow[], map: Record<string, boolean> | undefined) {
	const kept = rows.filter((row) => isDiffRowIncluded(row, map));
	const removals = kept.filter((row) => row.change === "removed").length;
	return {
		keys: kept.map((row) => row.key),
		removals,
		additions: kept.length - removals,
		total: kept.length,
	};
}

export const diffPlural = (count: number, word: string) =>
	`${count} ${word}${count === 1 ? "" : "s"}`;
