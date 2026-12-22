<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import {
	AUTH_LABELS,
	type AuthDetails,
	type AuthLabels,
	type AuthMode,
	type AuthStatus,
	type AuthStep,
	authPayload,
	authProblems,
	EMPTY_AUTH_DETAILS,
} from "../auth";
import { type AuthFormSize, type AuthFormVariant, authForm } from "../variants";
import { setAuthForm } from "./context";

let {
	onSubmit,
	variant = "card",
	size = "default",
	mode = $bindable("sign-in"),
	onModeChange,
	step = "details",
	status = "idle",
	error,
	details = $bindable({ ...EMPTY_AUTH_DETAILS }),
	onDetailsChange,
	code = $bindable(""),
	onCodeChange,
	onCode,
	codeLength = 6,
	pendingProvider,
	onProvider,
	labels: labelsProp,
	class: classProp,
	children,
	...rest
}: Omit<HTMLAttributes<HTMLDivElement>, "onsubmit" | "children"> & {
	/** Called with valid details; move `step` to "code" once a code is sent, or finish the sign-in. */
	onSubmit: (details: AuthDetails) => void;
	/** `card` on the card surface, `framed` with a rim around a page-coloured body, `plain` on the page. */
	variant?: AuthFormVariant;
	/** Measure, type and gaps; every control inside takes the same size. */
	size?: AuthFormSize;
	/** Bindable. */
	mode?: AuthMode;
	onModeChange?: (mode: AuthMode) => void;
	step?: AuthStep;
	/** Spinners while `submitting`, the error while `error`, the verified code while `success`. */
	status?: AuthStatus;
	/** Shown when `status` is "error"; field values are kept. */
	error?: string;
	/** Bindable: the typed details. */
	details?: Required<AuthDetails>;
	onDetailsChange?: (details: Required<AuthDetails>) => void;
	/** Bindable: the typed code. */
	code?: string;
	onCodeChange?: (code: string) => void;
	/** Called once every code digit is in. */
	onCode?: (code: string) => void;
	codeLength?: number;
	/** The provider whose redirect is in flight: it spins and the others wait. */
	pendingProvider?: string;
	onProvider?: (id: string) => void;
	labels?: Partial<AuthLabels>;
	children?: Snippet;
} = $props();

const uid = $props.id();
const labels = $derived({ ...AUTH_LABELS, ...labelsProp });
const s = $derived(authForm({ variant, size }));
let tried = $state(false);
const busy = $derived(status === "submitting");

// Going back to the details step starts the next code fresh.
$effect(() => {
	if (step === "details" && code) setCode("");
});

function setCode(next: string) {
	code = next;
	onCodeChange?.(next);
}

setAuthForm({
	id: uid,
	get s() {
		return s;
	},
	get size() {
		return size;
	},
	get labels() {
		return labels;
	},
	get mode() {
		return mode;
	},
	get step() {
		return step;
	},
	get status() {
		return status;
	},
	get error() {
		return error;
	},
	get busy() {
		return busy;
	},
	get details() {
		return details;
	},
	set(key, value) {
		details = { ...details, [key]: value };
		onDetailsChange?.(details);
	},
	get problems() {
		return tried ? authProblems(mode, details, labels) : {};
	},
	submit(event) {
		event.preventDefault();
		if (busy) return;
		tried = true;
		if (Object.keys(authProblems(mode, details, labels)).length) return;
		onSubmit(authPayload(mode, details));
	},
	switchMode() {
		mode = mode === "sign-in" ? "sign-up" : "sign-in";
		onModeChange?.(mode);
		tried = false;
	},
	get code() {
		return code;
	},
	setCode,
	get codeLength() {
		return codeLength;
	},
	get onCode() {
		return onCode;
	},
	get pendingProvider() {
		return pendingProvider;
	},
	get onProvider() {
		return onProvider;
	},
});
</script>

<div
	data-slot="auth-form"
	data-variant={variant}
	data-mode={mode}
	data-step={step}
	class={cn(s.root(), classProp)}
	{...rest}
>
	<div class={s.body()}>{@render children?.()}</div>
</div>
