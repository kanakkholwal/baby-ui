import { getContext, hasContext, setContext } from "svelte";
import type { AuthDetails, AuthLabels, AuthMode, AuthStatus, AuthStep } from "../auth";
import type { AuthFormSize, authForm } from "../variants";

export type AuthFormState = {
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
	submit: (event: SubmitEvent) => void;
	switchMode: () => void;
	code: string;
	setCode: (code: string) => void;
	codeLength: number;
	onCode?: (code: string) => void;
	pendingProvider?: string;
	onProvider?: (id: string) => void;
};

const KEY = Symbol("auth-form");
/** The root's state behind getters, so every part reads the latest value. */
export const setAuthForm = (state: AuthFormState) => setContext(KEY, state);
export function authFormState(part: string): AuthFormState {
	if (!hasContext(KEY)) throw new Error(`${part} must be used inside <AuthForm>`);
	return getContext<AuthFormState>(KEY);
}
