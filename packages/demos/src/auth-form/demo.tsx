"use client";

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
	type AuthStatus,
	type AuthStep,
	Button,
} from "@baby-ui/react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { AUTH_CODE, AUTH_PROVIDERS } from "../data/auth";
import { controlProps } from "../data/preview-props";

export function AuthFormDemo({ props }: { props: Record<string, unknown> }) {
	const p = controlProps<ComponentProps<typeof AuthForm>>(props);
	const [step, setStep] = useState<AuthStep>("details");
	const [status, setStatus] = useState<AuthStatus>("idle");
	const [error, setError] = useState<string>();
	const [resendAt, setResendAt] = useState<number>();
	const [pending, setPending] = useState<string>();
	const [signedIn, setSignedIn] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	// The demo stands in for a server: requests wait a beat; the code is always the one shown below.
	const later = (run: () => void, ms = 900) => {
		clearTimeout(timer.current);
		timer.current = setTimeout(run, ms);
	};
	const restart = () => {
		setSignedIn(false);
		setStep("details");
		setStatus("idle");
	};
	if (signedIn)
		return (
			<div className="grid justify-items-center gap-3 text-sm">
				<p>You are signed in.</p>
				<Button variant="outline" size="sm" onClick={restart}>
					Start over
				</Button>
			</div>
		);
	return (
		<div className="grid w-full justify-items-center gap-3">
			<AuthForm
				variant={p.variant}
				size={p.size}
				step={step}
				status={status}
				error={error}
				pendingProvider={pending}
				onProvider={(id) => {
					setPending(id);
					later(() => {
						setPending(undefined);
						setSignedIn(true);
					});
				}}
				onSubmit={() => {
					setStatus("submitting");
					later(() => {
						setStatus("idle");
						setStep("code");
						setResendAt(Date.now() + 30_000);
					});
				}}
				onCode={(code) => {
					setStatus("submitting");
					later(() => {
						if (code === AUTH_CODE) {
							setStatus("success");
							later(() => setSignedIn(true), 1400);
						} else {
							setStatus("error");
							setError("That code didn't match. Check the latest email.");
						}
					});
				}}
			>
				<AuthFormHeader>
					<AuthFormBrand>
						<span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
							<svg
								viewBox="0 0 24 24"
								aria-hidden
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="size-5"
							>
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
							{AUTH_PROVIDERS.map((provider) => (
								<AuthFormProvider
									key={provider.id}
									value={provider.id}
									icon={
										<svg viewBox="0 0 24 24" aria-hidden fill="currentColor">
											{provider.mark.map((path) => (
												<path key={path.d} d={path.d} fill={path.fill} />
											))}
										</svg>
									}
								>
									{provider.label}
								</AuthFormProvider>
							))}
							<AuthFormPasskey onClick={() => later(() => setSignedIn(true))} />
						</AuthFormProviders>
						<AuthFormSeparator />
						<AuthFormFields />
					</AuthFormDetails>
					<AuthFormCode
						resendAt={resendAt}
						onResend={() => setResendAt(Date.now() + 30_000)}
						onBack={() => {
							setStep("details");
							setStatus("idle");
						}}
					/>
				</AuthFormSteps>
				<AuthFormFooter />
				<AuthFormLegal>
					By continuing you agree to the <a href="#terms">Terms</a> and{" "}
					<a href="#privacy">Privacy policy</a>.
				</AuthFormLegal>
			</AuthForm>
			{step === "code" ? (
				<p className="text-muted-foreground text-xs">Demo code: {AUTH_CODE}</p>
			) : null}
		</div>
	);
}
