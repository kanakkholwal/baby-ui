"use client";

import {
	type ComponentProps,
	createContext,
	type FormEvent,
	type ReactNode,
	useContext,
	useEffect,
	useId,
	useState,
} from "react";
import { Alert, AlertDescription } from "../../alert/react/alert";
import { Button } from "../../button/react/button";
import { Checkbox } from "../../checkbox/react/checkbox";
import { Field, FieldError, FieldLabel, FieldSeparator } from "../../field/react/field";
import { Input } from "../../input/react/input";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPMessage,
	InputOTPResend,
	InputOTPSlot,
	InputOTPVerified,
} from "../../input-otp/react/input-otp";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import { PasswordInput } from "../../password-input/react/password-input";
import {
	AUTH_LABELS,
	type AuthDetails,
	type AuthLabels,
	type AuthMode,
	type AuthStatus,
	type AuthStep,
	authCopy,
	authPayload,
	authProblems,
	EMPTY_AUTH_DETAILS,
	fillAuthLabel,
	resendSeconds,
} from "../auth";
import {
	AUTH_FORM_LINK_SIZE,
	type AuthFormSize,
	type AuthFormVariant,
	authForm,
} from "../variants";

export type {
	AuthDetails,
	AuthFormSize,
	AuthFormVariant,
	AuthLabels,
	AuthMode,
	AuthStatus,
	AuthStep,
};

type AuthCtx = {
	id: string;
	s: ReturnType<typeof authForm>;
	size: AuthFormSize;
	labels: AuthLabels;
	mode: AuthMode;
	step: AuthStep;
	status: AuthStatus;
	error?: string;
	busy: boolean;
	details: Required<AuthDetails>;
	set: <K extends keyof AuthDetails>(key: K, value: Required<AuthDetails>[K]) => void;
	problems: Partial<Record<"email" | "name" | "password", string>>;
	submit: (event: FormEvent) => void;
	switchMode: () => void;
	code: string;
	setCode: (code: string) => void;
	codeLength: number;
	onCode?: (code: string) => void;
	pendingProvider?: string;
	onProvider?: (id: string) => void;
};

const AuthContext = createContext<AuthCtx | null>(null);

function useAuth(part: string): AuthCtx {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error(`${part} must be used inside <AuthForm>`);
	return ctx;
}

export interface AuthFormProps extends Omit<ComponentProps<"div">, "onSubmit"> {
	/** Called with valid details; move `step` to "code" once a code is sent, or finish the sign-in. */
	onSubmit: (details: AuthDetails) => void;
	/** `card` on the card surface, `framed` with a rim around a page-coloured body, `plain` on the page. */
	variant?: AuthFormVariant;
	/** Measure, type and gaps; every control inside takes the same size. */
	size?: AuthFormSize;
	mode?: AuthMode;
	defaultMode?: AuthMode;
	onModeChange?: (mode: AuthMode) => void;
	step?: AuthStep;
	/** Spinners while `submitting`, the error while `error`, the verified code while `success`. */
	status?: AuthStatus;
	/** Shown when `status` is "error"; field values are kept. */
	error?: string;
	/** The typed details, controlled; pair with `onDetailsChange`. */
	details?: Required<AuthDetails>;
	defaultDetails?: Required<AuthDetails>;
	onDetailsChange?: (details: Required<AuthDetails>) => void;
	/** The typed code, controlled; pair with `onCodeChange`. */
	code?: string;
	onCodeChange?: (code: string) => void;
	/** Called once every code digit is in. */
	onCode?: (code: string) => void;
	codeLength?: number;
	/** The provider whose redirect is in flight: it spins and the others wait. */
	pendingProvider?: string;
	onProvider?: (id: string) => void;
	labels?: Partial<AuthLabels>;
}

/** The root: mode, step, status and the typed details live here. Compose the parts inside. */
export function AuthForm({
	onSubmit,
	variant = "card",
	size = "default",
	mode: modeProp,
	defaultMode = "sign-in",
	onModeChange,
	step = "details",
	status = "idle",
	error,
	details: detailsProp,
	defaultDetails = EMPTY_AUTH_DETAILS,
	onDetailsChange,
	code: codeProp,
	onCodeChange,
	onCode,
	codeLength = 6,
	pendingProvider,
	onProvider,
	labels: labelsProp,
	className,
	children,
	...props
}: AuthFormProps) {
	const id = useId();
	const labels = { ...AUTH_LABELS, ...labelsProp };
	const s = authForm({ variant, size });
	const [mode, setMode] = useControllable(modeProp, defaultMode, onModeChange);
	const [details, setDetails] = useControllable(
		detailsProp,
		defaultDetails,
		onDetailsChange,
	);
	const [code, setCode] = useControllable(codeProp, "", onCodeChange);
	const [tried, setTried] = useState(false);
	const busy = status === "submitting";

	// Going back to the details step starts the next code fresh.
	// biome-ignore lint/correctness/useExhaustiveDependencies: the step change is the trigger.
	useEffect(() => {
		if (step === "details" && code) setCode("");
	}, [step]);

	const ctx: AuthCtx = {
		id,
		s,
		size,
		labels,
		mode,
		step,
		status,
		error,
		busy,
		details,
		set: (key, value) => setDetails({ ...details, [key]: value }),
		problems: tried ? authProblems(mode, details, labels) : {},
		submit: (event) => {
			event.preventDefault();
			if (busy) return;
			setTried(true);
			if (Object.keys(authProblems(mode, details, labels)).length) return;
			onSubmit(authPayload(mode, details));
		},
		switchMode: () => {
			setMode(mode === "sign-in" ? "sign-up" : "sign-in");
			setTried(false);
		},
		code,
		setCode,
		codeLength,
		onCode,
		pendingProvider,
		onProvider,
	};

	return (
		<AuthContext.Provider value={ctx}>
			<div
				data-slot="auth-form"
				data-variant={variant}
				data-mode={mode}
				data-step={step}
				className={cn(s.root(), className)}
				{...props}
			>
				<div className={s.body()}>{children}</div>
			</div>
		</AuthContext.Provider>
	);
}

export function AuthFormHeader({ className, ...props }: ComponentProps<"header">) {
	const { s } = useAuth("AuthFormHeader");
	return (
		<header
			data-slot="auth-form-header"
			className={cn(s.header(), className)}
			{...props}
		/>
	);
}

/** Your logo above the title. */
export function AuthFormBrand({ className, ...props }: ComponentProps<"div">) {
	const { s } = useAuth("AuthFormBrand");
	return (
		<div data-slot="auth-form-brand" className={cn(s.brand(), className)} {...props} />
	);
}

export interface AuthFormTitleProps extends Omit<ComponentProps<"h1">, "children"> {
	/** Heading level; use 2 when the page already has its own h1. */
	level?: 1 | 2 | 3;
	/** Replaces the mode's and step's own title. */
	children?: ReactNode;
}

export function AuthFormTitle({
	level = 1,
	className,
	children,
	...props
}: AuthFormTitleProps) {
	const { s, id, step, mode, labels } = useAuth("AuthFormTitle");
	const Heading = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
	const text =
		children ?? (step === "code" ? labels.codeTitle : authCopy(mode, labels).title);
	return (
		<Heading
			id={`${id}-title`}
			data-slot="auth-form-title"
			className={cn(s.title(), className)}
			{...props}
		>
			<span key={`${step}-${mode}`} className={s.swap()}>
				{text}
			</span>
		</Heading>
	);
}

export function AuthFormDescription({
	className,
	children,
	...props
}: ComponentProps<"p">) {
	const { s, step, mode, labels, codeLength, details } = useAuth("AuthFormDescription");
	const text =
		children ??
		(step === "code"
			? fillAuthLabel(labels.codeDescription, {
					length: codeLength,
					email: details.email.trim(),
				})
			: authCopy(mode, labels).description);
	return (
		<p
			data-slot="auth-form-description"
			className={cn(s.description(), className)}
			{...props}
		>
			<span key={`${step}-${mode}`} className={s.swap()}>
				{text}
			</span>
		</p>
	);
}

/** Holds the details and code steps in one cell, so the form eases between their heights. */
export function AuthFormSteps({ className, ...props }: ComponentProps<"div">) {
	const { s } = useAuth("AuthFormSteps");
	return (
		<div data-slot="auth-form-steps" className={cn(s.steps(), className)} {...props} />
	);
}

/** The details step: a form around providers, the separator and the fields. */
export function AuthFormDetails({
	className,
	children,
	...props
}: ComponentProps<"form">) {
	const { s, id, step, submit } = useAuth("AuthFormDetails");
	return (
		<div data-active={step === "details"} inert={step !== "details"} className={s.step()}>
			<div className={s.stepInner()}>
				<form
					noValidate
					data-slot="auth-form-details"
					aria-labelledby={`${id}-title`}
					onSubmit={submit}
					className={cn(s.form(), className)}
					{...props}
				>
					{children}
				</form>
			</div>
		</div>
	);
}

export function AuthFormProviders({ className, ...props }: ComponentProps<"div">) {
	const { s } = useAuth("AuthFormProviders");
	return (
		<div
			data-slot="auth-form-providers"
			className={cn(s.providers(), className)}
			{...props}
		/>
	);
}

export interface AuthFormProviderProps
	extends Omit<ComponentProps<"button">, "value" | "children"> {
	/** Passed to `onProvider`; matches `pendingProvider` while its redirect runs. */
	value: string;
	/** Your brand mark; the component ships none. */
	icon?: ReactNode;
	/** The provider's name, read into "Continue with {provider}". */
	children: ReactNode;
}

export function AuthFormProvider({
	value,
	icon,
	children,
	className,
}: AuthFormProviderProps) {
	const { s, size, busy, pendingProvider, onProvider, labels } =
		useAuth("AuthFormProvider");
	const [before = "", after = ""] = labels.continueWith.split("{provider}");
	return (
		<Button
			type="button"
			variant="outline"
			size={size}
			loading={pendingProvider === value}
			disabled={busy || (pendingProvider !== undefined && pendingProvider !== value)}
			onClick={() => onProvider?.(value)}
			className={className}
		>
			{icon ? <span className={s.providerIcon()}>{icon}</span> : null}
			{before ? <span className={s.providerVerb()}>{before}</span> : null}
			{children}
			{after ? <span className={s.providerVerb()}>{after}</span> : null}
		</Button>
	);
}

/** "Sign in with a passkey"; shown in sign-in mode only. */
export function AuthFormPasskey({
	onClick,
	className,
	children,
}: {
	onClick: () => void;
	className?: string;
	children?: ReactNode;
}) {
	const { s, size, busy, mode, labels } = useAuth("AuthFormPasskey");
	if (mode !== "sign-in") return null;
	return (
		<Button
			type="button"
			variant="outline"
			size={size}
			data-passkey=""
			disabled={busy}
			onClick={onClick}
			className={className}
		>
			<span className={s.providerIcon()}>
				<KeyIcon />
			</span>
			{children ?? labels.passkey}
		</Button>
	);
}

/** A passkey's key: a round bow and a short bitted shaft. */
function KeyIcon() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="15.5" cy="8.5" r="4.5" />
			<path d="m12.3 11.7-8.3 8.3M7.5 16.5l2 2M5 19l1.5 1.5" />
		</svg>
	);
}

export function AuthFormSeparator({
	className,
	children,
}: {
	className?: string;
	children?: ReactNode;
}) {
	const { labels } = useAuth("AuthFormSeparator");
	return (
		<FieldSeparator className={className}>{children ?? labels.separator}</FieldSeparator>
	);
}

/** Name, email, password and updates (the sign-up ones unfold), the error and the submit. */
export function AuthFormFields() {
	const { s, id, size, labels, mode, step, status, error, busy, details, set, problems } =
		useAuth("AuthFormFields");
	const signUp = mode === "sign-up";
	const fieldSize = size === "sm" ? "sm" : "default";
	return (
		<>
			<div data-open={signUp} inert={!signUp} className={s.fold()}>
				<div className={s.foldInner()}>
					<Field size={fieldSize} data-invalid={Boolean(problems.name)}>
						<FieldLabel htmlFor={`${id}-name`}>{labels.name}</FieldLabel>
						<Input
							id={`${id}-name`}
							size={size}
							autoComplete="name"
							placeholder={labels.namePlaceholder}
							value={details.name}
							invalid={Boolean(problems.name)}
							onChange={(event) => set("name", event.target.value)}
						/>
						{problems.name ? <FieldError>{problems.name}</FieldError> : null}
					</Field>
				</div>
			</div>
			<Field size={fieldSize} data-invalid={Boolean(problems.email)}>
				<FieldLabel htmlFor={`${id}-email`}>{labels.email}</FieldLabel>
				<Input
					id={`${id}-email`}
					size={size}
					type="email"
					inputMode="email"
					autoComplete="email"
					placeholder={labels.emailPlaceholder}
					value={details.email}
					invalid={Boolean(problems.email)}
					onChange={(event) => set("email", event.target.value)}
				/>
				{problems.email ? <FieldError>{problems.email}</FieldError> : null}
			</Field>
			<div data-open={signUp} inert={!signUp} className={s.fold()}>
				<div className={s.foldInner()}>
					<Field size={fieldSize} data-invalid={Boolean(problems.password)}>
						<FieldLabel htmlFor={`${id}-password`}>{labels.password}</FieldLabel>
						<PasswordInput
							id={`${id}-password`}
							label={labels.password}
							size={size}
							autoComplete="new-password"
							placeholder={labels.passwordPlaceholder}
							value={details.password}
							onValueChange={(value) => set("password", value)}
						/>
						{problems.password ? <FieldError>{problems.password}</FieldError> : null}
					</Field>
					<Checkbox
						size={size}
						label={labels.updates}
						checked={details.updates}
						onCheckedChange={(value) => set("updates", value)}
					/>
				</div>
			</div>
			{status === "error" && error && step === "details" ? (
				<Alert variant="destructive">
					<AlertDescription>{error}</AlertDescription>
				</Alert>
			) : null}
			<Button type="submit" size={size} loading={busy}>
				<span key={mode} className={s.swap()}>
					{authCopy(mode, labels).submit}
				</span>
			</Button>
		</>
	);
}

export interface AuthFormCodeProps {
	/** Epoch ms when a new code may be requested; the countdown runs until then. */
	resendAt?: number;
	/** Shows the resend line. */
	onResend?: () => void;
	/** Shows "Use a different email". */
	onBack?: () => void;
	className?: string;
}

/** The code step: one real input (paste and autofill work), the resend countdown and a way back. */
export function AuthFormCode({
	resendAt,
	onResend,
	onBack,
	className,
}: AuthFormCodeProps) {
	const {
		s,
		id,
		size,
		labels,
		step,
		status,
		error,
		busy,
		code,
		setCode,
		codeLength,
		onCode,
	} = useAuth("AuthFormCode");
	const [now, setNow] = useState(() => Date.now());
	const wait = resendSeconds(resendAt, now);
	const failed = status === "error" && Boolean(error);

	// A one-second clock for the resend countdown, only while one is pending on this step.
	useEffect(() => {
		if (step !== "code" || resendAt === undefined) return;
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, [step, resendAt]);

	return (
		<div data-active={step === "code"} inert={step !== "code"} className={s.step()}>
			<div className={s.stepInner()}>
				<div data-slot="auth-form-code" className={cn(s.form(), className)}>
					<p className={s.codeIntro()}>{labels.codeIntro}</p>
					<div className={s.codeField()}>
						<InputOTP
							maxLength={codeLength}
							size={size}
							value={code}
							invalid={status === "error"}
							status={
								status === "submitting"
									? "verifying"
									: status === "success"
										? "success"
										: "idle"
							}
							onChange={setCode}
							onComplete={(value: string) => onCode?.(value)}
							disabled={busy || status === "success"}
							aria-label={labels.code}
							aria-describedby={failed ? `${id}-code-error` : undefined}
						>
							<InputOTPGroup>
								{Array.from({ length: codeLength }, (_, index) => (
									// biome-ignore lint/suspicious/noArrayIndexKey: slots are positional.
									<InputOTPSlot key={index} index={index} />
								))}
							</InputOTPGroup>
							<InputOTPVerified>{labels.verified}</InputOTPVerified>
						</InputOTP>
					</div>
					<div className={s.codeMeta()}>
						<InputOTPMessage open={failed} id={`${id}-code-error`}>
							{error}
						</InputOTPMessage>
						{onResend ? (
							<InputOTPResend
								seconds={wait}
								onResend={onResend}
								hidden={status === "success"}
								disabled={busy}
								prompt={labels.resendPrompt}
							/>
						) : null}
						{onBack ? (
							<Button
								variant="link"
								size={AUTH_FORM_LINK_SIZE[size]}
								disabled={busy}
								onClick={onBack}
								className={s.footerAction()}
							>
								{labels.back}
							</Button>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
}

/** "New here? Create an account", switching mode; hidden on the code step. */
export function AuthFormFooter({ className }: { className?: string }) {
	const { s, size, labels, mode, step, switchMode } = useAuth("AuthFormFooter");
	if (step !== "details") return null;
	const copy = authCopy(mode, labels);
	return (
		<p data-slot="auth-form-footer" className={cn(s.footer(), className)}>
			<span key={mode} className={s.swap()}>
				{copy.switchPrompt}{" "}
				<Button
					variant="link"
					size={AUTH_FORM_LINK_SIZE[size]}
					onClick={switchMode}
					className={s.footerAction()}
				>
					{copy.switchAction}
				</Button>
			</span>
		</p>
	);
}

/** Under the form, e.g. terms and privacy links. */
export function AuthFormLegal({ className, ...props }: ComponentProps<"div">) {
	const { s } = useAuth("AuthFormLegal");
	return (
		<div data-slot="auth-form-legal" className={cn(s.legal(), className)} {...props} />
	);
}
