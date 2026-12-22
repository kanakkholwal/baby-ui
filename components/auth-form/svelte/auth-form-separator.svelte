<script lang="ts">
import type { Snippet } from "svelte";
import FieldSeparator from "../../field/svelte/field-separator.svelte";
import { authFormState } from "./context";

let { children, class: classProp }: { children?: Snippet; class?: string } = $props();
const ctx = authFormState("AuthFormSeparator");
</script>

<FieldSeparator class={classProp}>
	{#if children}{@render children()}{:else}{ctx.labels.separator}{/if}
</FieldSeparator>
