import { tv, type VariantProps } from "tailwind-variants";
import type { ButtonSize } from "../button/variants";

export const authForm = tv({
	slots: {
		root: "@container mx-auto w-full text-foreground",
		// The framed rim wraps this; card and plain leave it bare.
		body: "",
		header: "grid text-center",
		brand: "mb-3 flex justify-center",
		title: "m-0 text-balance font-semibold tracking-tight",
		description: "m-0 text-pretty text-muted-foreground",
		// Copy that changes with mode or step rises in through a short blur instead of snapping.
		swap: "inline-block transition-[opacity,translate,filter] duration-(--duration-base) ease-(--ease-ui-out) starting:translate-y-1 starting:opacity-0 starting:blur-[2px] motion-reduce:transition-none",
		// Both steps share one cell; the inactive one folds, so the card eases between heights.
		steps: "grid",
		step: "col-start-1 row-start-1 grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-(--duration-collapse) ease-(--ease-out-quad) data-[active=true]:grid-rows-[1fr] data-[active=true]:opacity-100 motion-reduce:transition-none",
		stepInner: "min-h-0 overflow-hidden",
		form: "grid p-px",
		// Two to a row once the body is 22rem wide; the passkey and an odd provider out span the row.
		providers: [
			"grid gap-2 @[22rem]:grid-cols-2 [&>[data-passkey]]:col-span-full",
			"[&>:not([data-passkey]):last-child:nth-child(odd)]:col-span-full",
			"[&:has(>[data-passkey])>:nth-last-child(2):nth-child(odd)]:col-span-full",
		],
		providerIcon: "grid size-4 shrink-0 place-items-center [&>*]:size-4",
		// Two to a row, a button reads its provider's name; the full phrase stays for screen readers.
		providerVerb: "@[22rem]:sr-only",
		// A closed fold also pulls in the form's gap, so nothing is left where it was.
		fold: "grid grid-rows-[1fr] self-start opacity-100 transition-[grid-template-rows,opacity,margin] duration-(--duration-collapse) ease-(--ease-out-quad) data-[open=false]:grid-rows-[0fr] data-[open=false]:opacity-0 motion-reduce:transition-none",
		foldInner: "grid min-h-0 overflow-hidden px-px",
		codeIntro: "m-0 text-center text-muted-foreground",
		codeField: "flex justify-center",
		codeMeta: "grid justify-items-center gap-2",
		footer: "m-0 text-center text-muted-foreground",
		// An inline link sits on the sentence's baseline at its type size.
		footerAction: "h-auto p-0 align-baseline text-[length:inherit]",
		legal:
			"text-pretty text-center text-muted-foreground text-xs [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-foreground",
	},
	variants: {
		/** `card` sits on the card surface; `framed` adds a rim around a page-coloured body; `plain` sits on the page. */
		variant: {
			card: { root: "rounded-2xl bg-card p-6 @md:p-8" },
			framed: {
				root: "rounded-3xl bg-card p-1.5",
				body: "rounded-[calc(var(--radius-3xl)-0.375rem)] bg-background p-6 @md:p-8",
			},
			plain: {},
		},
		/** Measure, type and gaps; every control inside takes the same `size`. */
		size: {
			sm: {
				root: "max-w-88",
				header: "gap-1",
				title: "text-xl",
				description: "text-xs",
				steps: "mt-5",
				form: "gap-3",
				fold: "data-[open=false]:-mb-3",
				foldInner: "gap-3",
				codeIntro: "text-xs",
				footer: "mt-5 text-xs",
				legal: "mt-3",
			},
			default: {
				root: "max-w-100",
				header: "gap-1.5",
				title: "text-2xl",
				description: "text-sm",
				steps: "mt-6",
				form: "gap-4",
				fold: "data-[open=false]:-mb-4",
				foldInner: "gap-4",
				codeIntro: "text-sm",
				footer: "mt-6 text-sm",
				legal: "mt-4",
			},
			lg: {
				root: "max-w-112",
				header: "gap-2",
				title: "text-3xl",
				description: "text-base",
				steps: "mt-7",
				form: "gap-5",
				fold: "data-[open=false]:-mb-5",
				foldInner: "gap-5",
				codeIntro: "text-base",
				footer: "mt-7 text-base",
				legal: "mt-5 text-sm",
			},
		},
	},
	defaultVariants: { variant: "card", size: "default" },
});

export type AuthFormVariant = NonNullable<VariantProps<typeof authForm>["variant"]>;
export type AuthFormSize = NonNullable<VariantProps<typeof authForm>["size"]>;

/** The inline mode-switch and back links, one button step below the form's controls. */
export const AUTH_FORM_LINK_SIZE: Record<AuthFormSize, ButtonSize> = {
	sm: "xs",
	default: "sm",
	lg: "default",
};
