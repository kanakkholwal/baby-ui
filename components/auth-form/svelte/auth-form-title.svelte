<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authCopy } from "../auth";
import { authFormState } from "./context";

let {
	level = 1,
	class: classProp,
	children,
	...rest
}: Omit<HTMLAttributes<HTMLHeadingElement>, "children"> & {
	/** Heading level; use 2 when the page already has its own h1. */
	level?: 1 | 2 | 3;
	/** Replaces the mode's and step's own title. */
	children?: Snippet;
} = $props();

const ctx = authFormState("AuthFormTitle");
const text = $derived(
	ctx.step === "code" ? ctx.labels.codeTitle : authCopy(ctx.mode, ctx.labels).title,
);
</script>

<svelte:element
	this={level === 1 ? "h1" : level === 2 ? "h2" : "h3"}
	id="{ctx.id}-title"
	data-slot="auth-form-title"
	class={cn(ctx.s.title(), classProp)}
	{...rest}
>
	{#key `${ctx.step}-${ctx.mode}`}
		<span class={ctx.s.swap()}>
			{#if children}{@render children()}{:else}{text}{/if}
		</span>
	{/key}
</svelte:element>
