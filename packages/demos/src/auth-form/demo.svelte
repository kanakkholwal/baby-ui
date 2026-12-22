<script lang="ts">
import {
	AuthForm,
	AuthFormBrand,
	AuthFormCode,
	AuthFormDescription,
	AuthFormDetails,
	AuthFormFields,
	AuthFormFooter,
	AuthFormHeader,
	AuthFormLegal,
	AuthFormPasskey,
	AuthFormProvider,
	AuthFormProviders,
	AuthFormSeparator,
	AuthFormSteps,
	AuthFormTitle,
	Button,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { AUTH_CODE, AUTH_PROVIDERS } from "../data/auth";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
type Props = ComponentProps<typeof AuthForm>;
const p = $derived(controlProps<Props>(props));
let step = $state<NonNullable<Props["step"]>>("details");
let status = $state<NonNullable<Props["status"]>>("idle");
let error = $state<string>();
let resendAt = $state<number>();
let pending = $state<string>();
let signedIn = $state(false);
let timer: ReturnType<typeof setTimeout> | undefined;
$effect(() => () => clearTimeout(timer));
// The demo stands in for a server: requests wait a beat; the code is always the one shown below.
function later(run: () => void, ms = 900) {
	clearTimeout(timer);
	timer = setTimeout(run, ms);
}
function restart() {
	signedIn = false;
	step = "details";
	status = "idle";
}
</script>

{#if signedIn}
	<div class="grid justify-items-center gap-3 text-sm">
		<p>You are signed in.</p>
		<Button variant="outline" size="sm" onclick={restart}>Start over</Button>
	</div>
{:else}
	<div class="grid w-full justify-items-center gap-3">
		<AuthForm
			variant={p.variant}
			size={p.size}
			{step}
			{status}
			{error}
			pendingProvider={pending}
			onProvider={(id) => {
				pending = id;
				later(() => {
					pending = undefined;
					signedIn = true;
				});
			}}
			onSubmit={() => {
				status = "submitting";
				later(() => {
					status = "idle";
					step = "code";
					resendAt = Date.now() + 30_000;
				});
			}}
			onCode={(code) => {
				status = "submitting";
				later(() => {
					if (code === AUTH_CODE) {
						status = "success";
						later(() => (signedIn = true), 1400);
					} else {
						status = "error";
						error = "That code didn't match. Check the latest email.";
					}
				});
			}}
		>
			<AuthFormHeader>
				<AuthFormBrand>
					<span class="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
						<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5">
							<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z" />
							<path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
						</svg>
					</span>
				</AuthFormBrand>
				<AuthFormTitle />
				<AuthFormDescription />
			</AuthFormHeader>
			<AuthFormSteps>
				<AuthFormDetails>
					<AuthFormProviders>
						{#each AUTH_PROVIDERS as provider (provider.id)}
							<AuthFormProvider value={provider.id}>
								{#snippet icon()}
									<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
										{#each provider.mark as path (path.d)}<path d={path.d} fill={path.fill} />{/each}
									</svg>
								{/snippet}
								{provider.label}
							</AuthFormProvider>
						{/each}
						<AuthFormPasskey onclick={() => later(() => (signedIn = true))} />
					</AuthFormProviders>
					<AuthFormSeparator />
					<AuthFormFields />
				</AuthFormDetails>
				<AuthFormCode
					{resendAt}
					onResend={() => (resendAt = Date.now() + 30_000)}
					onBack={() => {
						step = "details";
						status = "idle";
					}}
				/>
			</AuthFormSteps>
			<AuthFormFooter />
			<AuthFormLegal>
				By continuing you agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy policy</a>.
			</AuthFormLegal>
		</AuthForm>
		{#if step === "code"}<p class="text-muted-foreground text-xs">Demo code: {AUTH_CODE}</p>{/if}
	</div>
{/if}
