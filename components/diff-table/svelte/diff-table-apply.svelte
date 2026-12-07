<script lang="ts">
import Badge from "../../badge/svelte/badge.svelte";
import Button from "../../button/svelte/button.svelte";
import { diffPlural } from "../diff";
import { getDiffTable } from "./context";

/** Applies the included rows, then becomes the "N edits applied" confirmation. */
let { class: classProp }: { class?: string } = $props();

const table = getDiffTable("DiffTableApply");
</script>

{#if table.accepted}
	<Badge data-slot="diff-table-applied" variant="success" class="pop-in">{diffPlural(table.summary.total, "edit")} applied</Badge>
{:else}
	<Button data-slot="diff-table-apply" size="sm" disabled={table.summary.total === 0} onclick={table.apply} class={classProp}
		>Apply {diffPlural(table.summary.total, "change")}</Button
	>
{/if}
