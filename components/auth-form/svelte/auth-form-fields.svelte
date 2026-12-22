<script lang="ts">
import Alert from "../../alert/svelte/alert.svelte";
import AlertDescription from "../../alert/svelte/alert-description.svelte";
import Button from "../../button/svelte/button.svelte";
import Checkbox from "../../checkbox/svelte/checkbox.svelte";
import Field from "../../field/svelte/field.svelte";
import FieldError from "../../field/svelte/field-error.svelte";
import FieldLabel from "../../field/svelte/field-label.svelte";
import Input from "../../input/svelte/input.svelte";
import PasswordInput from "../../password-input/svelte/password-input.svelte";
import { authCopy } from "../auth";
import { authFormState } from "./context";

const ctx = authFormState("AuthFormFields");
const signUp = $derived(ctx.mode === "sign-up");
const fieldSize = $derived(ctx.size === "sm" ? "sm" : "default");
</script>

<!-- Name, email, password and updates (the sign-up ones unfold), the error and the submit. -->
<div data-open={signUp} inert={!signUp} class={ctx.s.fold()}>
	<div class={ctx.s.foldInner()}>
		<Field size={fieldSize} data-invalid={Boolean(ctx.problems.name)}>
			<FieldLabel for="{ctx.id}-name">{ctx.labels.name}</FieldLabel>
			<Input
				id="{ctx.id}-name"
				size={ctx.size}
				autocomplete="name"
				placeholder={ctx.labels.namePlaceholder}
				bind:value={() => ctx.details.name, (value) => ctx.set("name", value)}
				invalid={Boolean(ctx.problems.name)}
			/>
			{#if ctx.problems.name}<FieldError>{ctx.problems.name}</FieldError>{/if}
		</Field>
	</div>
</div>
<Field size={fieldSize} data-invalid={Boolean(ctx.problems.email)}>
	<FieldLabel for="{ctx.id}-email">{ctx.labels.email}</FieldLabel>
	<Input
		id="{ctx.id}-email"
		size={ctx.size}
		type="email"
		inputmode="email"
		autocomplete="email"
		placeholder={ctx.labels.emailPlaceholder}
		bind:value={() => ctx.details.email, (value) => ctx.set("email", value)}
		invalid={Boolean(ctx.problems.email)}
	/>
	{#if ctx.problems.email}<FieldError>{ctx.problems.email}</FieldError>{/if}
</Field>
<div data-open={signUp} inert={!signUp} class={ctx.s.fold()}>
	<div class={ctx.s.foldInner()}>
		<Field size={fieldSize} data-invalid={Boolean(ctx.problems.password)}>
			<FieldLabel for="{ctx.id}-password">{ctx.labels.password}</FieldLabel>
			<PasswordInput
				id="{ctx.id}-password"
				label={ctx.labels.password}
				size={ctx.size}
				autocomplete="new-password"
				placeholder={ctx.labels.passwordPlaceholder}
				bind:value={() => ctx.details.password, (value) => ctx.set("password", value)}
			/>
			{#if ctx.problems.password}<FieldError>{ctx.problems.password}</FieldError>{/if}
		</Field>
		<Checkbox
			size={ctx.size}
			label={ctx.labels.updates}
			checked={ctx.details.updates}
			onCheckedChange={(value) => ctx.set("updates", value)}
		/>
	</div>
</div>
{#if ctx.status === "error" && ctx.error && ctx.step === "details"}
	<Alert variant="destructive">
		<AlertDescription>{ctx.error}</AlertDescription>
	</Alert>
{/if}
<Button type="submit" size={ctx.size} loading={ctx.busy}>
	{#key ctx.mode}
		<span class={ctx.s.swap()}>{authCopy(ctx.mode, ctx.labels).submit}</span>
	{/key}
</Button>
