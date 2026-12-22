<script lang="ts">
import {
	AuthForm,
	AuthFormCode,
	AuthFormDescription,
	AuthFormDetails,
	AuthFormFields,
	AuthFormFooter,
	AuthFormHeader,
	AuthFormSteps,
	AuthFormTitle,
} from "@baby-ui/svelte";

let step = $state<"details" | "code">("details");
let status = $state<"idle" | "submitting" | "error" | "success">("idle");
</script>

<AuthForm
	{step}
	{status}
	onSubmit={async ({ email }) => {
		status = "submitting";
		await fetch("/api/auth/code", { method: "POST", body: email });
		status = "idle";
		step = "code";
	}}
	onCode={async (code) => {
		status = "submitting";
		const res = await fetch("/api/auth/verify", { method: "POST", body: code });
		status = res.ok ? "success" : "error";
	}}
>
	<AuthFormHeader>
		<AuthFormTitle />
		<AuthFormDescription />
	</AuthFormHeader>
	<AuthFormSteps>
		<AuthFormDetails>
			<AuthFormFields />
		</AuthFormDetails>
		<AuthFormCode onBack={() => (step = "details")} />
	</AuthFormSteps>
	<AuthFormFooter />
</AuthForm>
