export type AuthMode = "sign-in" | "sign-up";
export type AuthStep = "details" | "code";
/** `success` shows the code field's verified state; drive it from your verify call. */
export type AuthStatus = "idle" | "submitting" | "error" | "success";

export interface AuthDetails {
	email: string;
	/** Sign-up only. */
	name?: string;
	/** Sign-up only. */
	password?: string;
	/** Sign-up only: the product updates checkbox. */
	updates?: boolean;
}

/** Every string the form shows; `{provider}`, `{length}` and `{email}` are filled in. */
export interface AuthLabels {
	signInTitle: string;
	signInDescription: string;
	signInSubmit: string;
	signInSwitchPrompt: string;
	signInSwitchAction: string;
	signUpTitle: string;
	signUpDescription: string;
	signUpSubmit: string;
	signUpSwitchPrompt: string;
	signUpSwitchAction: string;
	codeTitle: string;
	codeDescription: string;
	codeIntro: string;
	continueWith: string;
	passkey: string;
	separator: string;
	name: string;
	namePlaceholder: string;
	email: string;
	emailPlaceholder: string;
	password: string;
	passwordPlaceholder: string;
	updates: string;
	code: string;
	resendPrompt: string;
	back: string;
	verified: string;
	emailProblem: string;
	nameProblem: string;
	passwordProblem: string;
}

export const AUTH_LABELS: AuthLabels = {
	signInTitle: "Welcome back",
	signInDescription: "Sign in with your work email. We'll send a code.",
	signInSubmit: "Continue with email",
	signInSwitchPrompt: "New here?",
	signInSwitchAction: "Create an account",
	signUpTitle: "Create your account",
	signUpDescription: "Start free; no card needed.",
	signUpSubmit: "Create account",
	signUpSwitchPrompt: "Already have an account?",
	signUpSwitchAction: "Sign in",
	codeTitle: "Check your email",
	codeDescription: "We sent a {length}-digit code to {email}.",
	codeIntro: "Enter it below, or paste it from the email.",
	continueWith: "Continue with {provider}",
	passkey: "Sign in with a passkey",
	separator: "or",
	name: "Full name",
	namePlaceholder: "Your full name",
	email: "Email",
	emailPlaceholder: "you@company.com",
	password: "Password",
	passwordPlaceholder: "At least 8 characters",
	updates: "Send me product updates",
	code: "One-time code",
	resendPrompt: "Didn't get a code?",
	back: "Use a different email",
	verified: "Verified",
	emailProblem: "Enter a full address, like name@example.com.",
	nameProblem: "Enter your full name.",
	passwordProblem: "Use at least 8 characters.",
};

export const EMPTY_AUTH_DETAILS: Required<AuthDetails> = {
	email: "",
	name: "",
	password: "",
	updates: false,
};

/** Fills `{key}` placeholders in a label. */
export const fillAuthLabel = (
	template: string,
	values: Record<string, string | number>,
) => template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** The mode's own heading, description, submit and switch copy. */
export function authCopy(mode: AuthMode, labels: AuthLabels) {
	return mode === "sign-up"
		? {
				title: labels.signUpTitle,
				description: labels.signUpDescription,
				submit: labels.signUpSubmit,
				switchPrompt: labels.signUpSwitchPrompt,
				switchAction: labels.signUpSwitchAction,
			}
		: {
				title: labels.signInTitle,
				description: labels.signInDescription,
				submit: labels.signInSubmit,
				switchPrompt: labels.signInSwitchPrompt,
				switchAction: labels.signInSwitchAction,
			};
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Field problems for the current mode; an empty object means the details can be sent. */
export function authProblems(mode: AuthMode, details: AuthDetails, labels: AuthLabels) {
	const problems: Partial<Record<"email" | "name" | "password", string>> = {};
	if (!EMAIL.test(details.email.trim())) problems.email = labels.emailProblem;
	if (mode === "sign-up") {
		if ((details.name ?? "").trim().length < 2) problems.name = labels.nameProblem;
		if ((details.password ?? "").length < 8) problems.password = labels.passwordProblem;
	}
	return problems;
}

/** What `onSubmit` receives: trimmed, and only the fields the mode asks for. */
export function authPayload(mode: AuthMode, details: Required<AuthDetails>): AuthDetails {
	return mode === "sign-up"
		? { ...details, email: details.email.trim(), name: details.name.trim() }
		: { email: details.email.trim() };
}

/** Whole seconds until a resend opens, never below zero. */
export const resendSeconds = (resendAt: number | undefined, now: number) =>
	resendAt === undefined ? 0 : Math.max(0, Math.ceil((resendAt - now) / 1000));
