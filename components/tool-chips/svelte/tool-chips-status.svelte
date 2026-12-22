<script lang="ts">
import type { Snippet } from "svelte";
import Spinner from "../../spinner/svelte/spinner.svelte";
import type { ToolChipsStepStatus } from "../variants";

let { status, icon }: { status: ToolChipsStepStatus; icon?: Snippet } = $props();
</script>

<!-- The status glyph on its own: a spinner, a drawn check, or a cross; `icon` replaces the check. -->
{#if status === "running"}
	<Spinner size="sm" label="Running" />
{:else if status === "error"}
	<svg role="img" viewBox="0 0 16 16" fill="none" aria-label="Failed" class="text-destructive-strong">
		<path d="m5 5 6 6M11 5l-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
	</svg>
{:else if icon}
	{@render icon()}
{:else}
	<svg role="img" viewBox="0 0 16 16" fill="none" aria-label="Done" class="text-success-strong">
		<path
			pathLength="1"
			d="m3.5 8.5 3 3 6-7"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="tool-chips-check"
		/>
	</svg>
{/if}
