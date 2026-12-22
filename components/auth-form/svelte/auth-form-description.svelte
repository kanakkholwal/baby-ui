<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authCopy, fillAuthLabel } from "../auth";
import { authFormState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLParagraphElement> = $props();
const ctx = authFormState("AuthFormDescription");
const text = $derived(
	ctx.step === "code"
		? fillAuthLabel(ctx.labels.codeDescription, {
				length: ctx.codeLength,
				email: ctx.details.email.trim(),
			})
		: authCopy(ctx.mode, ctx.labels).description,
);
</script>

<p data-slot="auth-form-description" class={cn(ctx.s.description(), classProp)} {...rest}>
	{#key `${ctx.step}-${ctx.mode}`}
		<span class={ctx.s.swap()}>
			{#if children}{@render children()}{:else}{text}{/if}
		</span>
	{/key}
</p>
