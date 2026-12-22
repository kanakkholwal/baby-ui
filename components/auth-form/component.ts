import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { authForm as authFormVariants } from "./variants";

const VARIANTS = ["card", "framed", "plain"];
const SIZES = ["sm", "default", "lg"];

export const authForm = defineComponent({
	slug: "auth-form",
	name: "Auth Form",
	description:
		"Sign in or sign up with providers, a passkey, or email and a one-time code. Every step and status comes from your props.",
	category: "blocks",
	status: "stable",
	variants: variantsOf(authFormVariants, ["variant", "size"]),
	props: [
		{
			name: "onSubmit",
			type: "(details: AuthDetails) => void",
			description:
				"AuthForm: called with valid details, the email plus name, password and updates when signing up.",
			required: true,
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"AuthForm: on the card surface, framed by a rim around a page-coloured body, or straight on the page.",
			default: "card",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "size",
			type: SIZES.map((v) => `"${v}"`).join(" | "),
			description:
				"AuthForm: measure, type and gaps; every input, button, checkbox and code slot takes the same size.",
			default: "default",
			control: { kind: "select", options: SIZES },
		},
		{
			name: "mode",
			type: '"sign-in" | "sign-up"',
			description:
				"AuthForm: sign-up unfolds name, password and updates. Controlled with `onModeChange` (bindable in Svelte), or `defaultMode`.",
			control: { kind: "none" },
		},
		{
			name: "step",
			type: '"details" | "code"',
			description: "AuthForm: move to `code` once your server has sent one.",
			default: "details",
			control: { kind: "none" },
		},
		{
			name: "status",
			type: '"idle" | "submitting" | "error" | "success"',
			description:
				"AuthForm: spinners while submitting, the error while error (the code shakes), the verified code on success.",
			default: "idle",
			control: { kind: "none" },
		},
		{
			name: "details",
			type: "{ email: string; name: string; password: string; updates: boolean }",
			description:
				"AuthForm: the typed details, controlled with `onDetailsChange` (bindable in Svelte), or `defaultDetails`.",
			control: { kind: "none" },
		},
		{
			name: "code",
			type: "string",
			description:
				"AuthForm: the typed code, controlled with `onCodeChange` (bindable in Svelte); `onCode` fires once every digit is in.",
			control: { kind: "none" },
		},
		{
			name: "pendingProvider",
			type: "string",
			description:
				"AuthForm: the AuthFormProvider whose redirect is in flight; it spins and the others wait.",
			control: { kind: "none" },
		},
		{
			name: "labels",
			type: "Partial<AuthLabels>",
			description:
				"AuthForm: every string the form shows, including validation messages; `{provider}`, `{length}` and `{email}` are filled in.",
			control: { kind: "none" },
		},
		{
			name: "level",
			type: "1 | 2 | 3",
			description: "AuthFormTitle: heading level; use 2 when the page has its own h1.",
			default: 1,
			control: { kind: "none" },
		},
		{
			name: "resendAt",
			type: "number",
			description:
				"AuthFormCode: epoch ms when Resend opens; the countdown shows until then. Pass `onResend` to show it.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion:
			"Steps and sign-up fields swap without folding, and changing copy appears without rising.",
		behaviour: [
			"Switching to sign-up unfolds name, password and updates; the card eases to its new height.",
			"The code step folds in over the details step in the same cell.",
			"A title, description, submit label or switch line that changes rises 4px through a 2px blur over 200ms.",
			"A wrong code shakes the slots; on success they fold into the verified pill.",
		],
	},
	a11y: {
		keyboard: [{ keys: ["Enter"], action: "Submit the current step" }],
		notes: [
			"Validation waits for the first submit; each field's message is linked as an alert.",
			"Folded fields and the inactive step are inert.",
			"The code field is one real input, so paste and one-time-code autofill work; its error is linked by aria-describedby.",
			"AuthFormTitle labels the details form; set `level` to keep the page's heading order.",
		],
	},
	guidance: {
		when: ["A sign-in or sign-up page with email codes, providers or passkeys."],
		whenNot: [{ text: "Email magic links only.", use: "email-magic-link" }],
		responsive: [
			"One column; the measure is 22, 25 or 28rem by size.",
			"Providers sit two to a row once the body is 22rem wide, reading just their names; the passkey spans the row.",
		],
		performance: ["No timers except a one-second clock while a resend countdown runs."],
		ai: [
			"Compose AuthForm > AuthFormHeader (Brand, Title, Description), AuthFormSteps > AuthFormDetails (Providers, Separator, Fields) and AuthFormCode, then AuthFormFooter and AuthFormLegal.",
			"Drive `step` and `status` from your auth calls; never fake them with timeouts.",
			"Pass provider icons yourself; the component ships no brand marks.",
		],
	},
	licenseOrigin: {
		source: "arc",
		url: "https://uiarc.dev",
		license: "MIT",
		copyright: "Copyright (c) 2026 Elia Kuratli",
	},
	impl: {
		react: {
			entry: "AuthForm",
		},
		svelte: {
			entry: "AuthForm",
		},
	},
	keywords: ["auth", "sign in", "sign up", "login", "otp", "passkey", "sso", "form"],
});
