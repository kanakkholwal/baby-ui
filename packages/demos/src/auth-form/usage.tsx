"use client";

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
	type AuthStatus,
	type AuthStep,
} from "@baby-ui/react";
import { useState } from "react";

export function Example() {
	const [step, setStep] = useState<AuthStep>("details");
	const [status, setStatus] = useState<AuthStatus>("idle");
	return (
		<AuthForm
			step={step}
			status={status}
			onSubmit={async ({ email }) => {
				setStatus("submitting");
				await fetch("/api/auth/code", { method: "POST", body: email });
				setStatus("idle");
				setStep("code");
			}}
			onCode={async (code) => {
				setStatus("submitting");
				const res = await fetch("/api/auth/verify", { method: "POST", body: code });
				setStatus(res.ok ? "success" : "error");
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
				<AuthFormCode onBack={() => setStep("details")} />
			</AuthFormSteps>
			<AuthFormFooter />
		</AuthForm>
	);
}
