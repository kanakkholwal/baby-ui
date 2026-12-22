<script lang="ts">
import type { HTMLFormAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authFormState } from "./context";

let {
	class: classProp,
	children,
	...rest
}: Omit<HTMLFormAttributes, "onsubmit"> = $props();
const ctx = authFormState("AuthFormDetails");
</script>

<!-- The details step: a form around providers, the separator and the fields. -->
<div data-active={ctx.step === "details"} inert={ctx.step !== "details"} class={ctx.s.step()}>
	<div class={ctx.s.stepInner()}>
		<form
			novalidate
			data-slot="auth-form-details"
			aria-labelledby="{ctx.id}-title"
			onsubmit={ctx.submit}
			class={cn(ctx.s.form(), classProp)}
			{...rest}
		>
			{@render children?.()}
		</form>
	</div>
</div>
