<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import Badge from "../../badge/svelte/badge.svelte";
import { cn } from "../../lib/cn";
import { DIFF_SIGN, diffPlural } from "../diff";
import { diffTable } from "../variants";
import { getDiffTable } from "./context";

/** Live removal and addition counts of the included rows. */
let { class: classProp, ...rest }: { class?: string } & HTMLAttributes<HTMLSpanElement> =
	$props();

const table = getDiffTable("DiffTableCounts");
</script>

<span {...rest} data-slot="diff-table-counts" aria-live="polite" class={cn(diffTable().counts(), classProp)}>
	<Badge variant="destructive" size="sm"
		><span aria-hidden="true">{DIFF_SIGN.removed}{table.summary.removals}</span><span class="sr-only"
			>{diffPlural(table.summary.removals, "removal")}</span
		></Badge
	>
	<Badge variant="success" size="sm"
		><span aria-hidden="true">{DIFF_SIGN.added}{table.summary.additions}</span><span class="sr-only"
			>{diffPlural(table.summary.additions, "addition")}</span
		></Badge
	>
</span>
