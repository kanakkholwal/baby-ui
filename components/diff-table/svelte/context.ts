import { getContext, setContext } from "svelte";
import type { DiffRow, diffSummary } from "../diff";

export type DiffTableContext = {
	readonly rows: DiffRow[];
	readonly included: Record<string, boolean>;
	readonly accepted: boolean;
	readonly summary: ReturnType<typeof diffSummary>;
	setRow: (row: DiffRow, next: boolean) => void;
	apply: () => void;
};

const KEY = Symbol("diff-table");

export function getDiffTable(part: string) {
	const context = getContext<DiffTableContext | undefined>(KEY);
	if (!context) throw new Error(`${part} must be inside DiffTable`);
	return context;
}
export const setDiffTable = (context: DiffTableContext) => setContext(KEY, context);
