<script lang="ts">
import Button from "../../button/svelte/button.svelte";
import InputOTP from "../../input-otp/svelte/input-otp.svelte";
import InputOTPGroup from "../../input-otp/svelte/input-otp-group.svelte";
import InputOTPMessage from "../../input-otp/svelte/input-otp-message.svelte";
import InputOTPResend from "../../input-otp/svelte/input-otp-resend.svelte";
import InputOTPSlot from "../../input-otp/svelte/input-otp-slot.svelte";
import InputOTPVerified from "../../input-otp/svelte/input-otp-verified.svelte";
import { cn } from "../../lib/cn";
import { resendSeconds } from "../auth";
import { AUTH_FORM_LINK_SIZE } from "../variants";
import { authFormState } from "./context";

let {
	resendAt,
	onResend,
	onBack,
	class: classProp,
}: {
	/** Epoch ms when a new code may be requested; the countdown runs until then. */
	resendAt?: number;
	/** Shows the resend line. */
	onResend?: () => void;
	/** Shows "Use a different email". */
	onBack?: () => void;
	class?: string;
} = $props();

const ctx = authFormState("AuthFormCode");
let now = $state(Date.now());
const wait = $derived(resendSeconds(resendAt, now));
const failed = $derived(ctx.status === "error" && Boolean(ctx.error));
const otpStatus = $derived(
	ctx.status === "submitting"
		? "verifying"
		: ctx.status === "success"
			? "success"
			: "idle",
);

// A one-second clock for the resend countdown, only while one is pending on this step.
$effect(() => {
	if (ctx.step !== "code" || resendAt === undefined) return;
	const timer = setInterval(() => (now = Date.now()), 1000);
	return () => clearInterval(timer);
});
</script>

<!-- The code step: one real input (paste and autofill work), the resend countdown and a way back. -->
<div data-active={ctx.step === "code"} inert={ctx.step !== "code"} class={ctx.s.step()}>
	<div class={ctx.s.stepInner()}>
		<div data-slot="auth-form-code" class={cn(ctx.s.form(), classProp)}>
			<p class={ctx.s.codeIntro()}>{ctx.labels.codeIntro}</p>
			<div class={ctx.s.codeField()}>
				<InputOTP
					maxlength={ctx.codeLength}
					size={ctx.size}
					bind:value={() => ctx.code, (value) => ctx.setCode(value)}
					invalid={ctx.status === "error"}
					status={otpStatus}
					onComplete={(value: string) => ctx.onCode?.(value)}
					disabled={ctx.busy || ctx.status === "success"}
					aria-label={ctx.labels.code}
					aria-describedby={failed ? `${ctx.id}-code-error` : undefined}
				>
					{#snippet children({ cells })}
						<InputOTPGroup>
							{#each cells as cell, i (i)}<InputOTPSlot {cell} />{/each}
						</InputOTPGroup>
						<InputOTPVerified>{ctx.labels.verified}</InputOTPVerified>
					{/snippet}
				</InputOTP>
			</div>
			<div class={ctx.s.codeMeta()}>
				<InputOTPMessage open={failed} id="{ctx.id}-code-error">{ctx.error}</InputOTPMessage>
				{#if onResend}
					<InputOTPResend
						seconds={wait}
						{onResend}
						hidden={ctx.status === "success"}
						disabled={ctx.busy}
						prompt={ctx.labels.resendPrompt}
					/>
				{/if}
				{#if onBack}
					<Button
						variant="link"
						size={AUTH_FORM_LINK_SIZE[ctx.size]}
						disabled={ctx.busy}
						onclick={onBack}
						class={ctx.s.footerAction()}
					>
						{ctx.labels.back}
					</Button>
				{/if}
			</div>
		</div>
	</div>
</div>
