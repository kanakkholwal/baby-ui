<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { type DiffRow, diffSummary, seedDiffIncluded } from "../diff";
import { diffTable } from "../variants";
import { setDiffTable } from "./context";

let {
	rows,
	included = $bindable(),
	onIncludedChange,
	accepted = $bindable(false),
	onAcceptedChange,
	onApply,
	children,
	class: classProp,
	...rest
}: {
	/** Every changed row; counts and Apply read them, DiffTableRow renders each one. */
	rows: DiffRow[];
	/** Include/exclude map keyed by row key. Bindable; omit to let the table own it. */
	included?: Record<string, boolean>;
	onIncludedChange?: (included: Record<string, boolean>) => void;
	/** Bindable. */
	accepted?: boolean;
	onAcceptedChange?: (accepted: boolean) => void;
	onApply?: (includedKeys: string[]) => void;
	children?: Snippet;
	class?: string;
} & HTMLAttributes<HTMLDivElement> = $props();

const map = $derived(included ?? seedDiffIncluded(rows));
const summary = $derived(diffSummary(rows, map));

setDiffTable({
	get rows() {
		return rows;
	},
	get included() {
		return map;
	},
	get accepted() {
		return accepted;
	},
	get summary() {
		return summary;
	},
	setRow(row, next) {
		included = { ...map, [row.key]: next };
		onIncludedChange?.(included);
	},
	apply() {
		accepted = true;
		onAcceptedChange?.(true);
		onApply?.(summary.keys);
	},
});
</script>

<div {...rest} data-slot="diff-table" class={cn(diffTable().root(), classProp)}>
	{@render children?.()}
</div>
