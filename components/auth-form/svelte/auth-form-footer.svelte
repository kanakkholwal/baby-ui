<script lang="ts">
import Button from "../../button/svelte/button.svelte";
import { cn } from "../../lib/cn";
import { authCopy } from "../auth";
import { AUTH_FORM_LINK_SIZE } from "../variants";
import { authFormState } from "./context";

let { class: classProp }: { class?: string } = $props();
const ctx = authFormState("AuthFormFooter");
const copy = $derived(authCopy(ctx.mode, ctx.labels));
</script>

<!-- "New here? Create an account", switching mode; hidden on the code step. -->
{#if ctx.step === "details"}
	<p data-slot="auth-form-footer" class={cn(ctx.s.footer(), classProp)}>
		{#key ctx.mode}
			<span class={ctx.s.swap()}>
				{copy.switchPrompt}
				<Button
					variant="link"
					size={AUTH_FORM_LINK_SIZE[ctx.size]}
					onclick={ctx.switchMode}
					class={ctx.s.footerAction()}
				>
					{copy.switchAction}
				</Button>
			</span>
		{/key}
	</p>
{/if}
