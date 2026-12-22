"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import {
	type ComponentProps,
	createContext,
	useContext,
	useEffect,
	useId,
	useRef,
} from "react";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import { attachRadioPill } from "../../radio-group/glide";
import {
	type ContactSectionStatus,
	type ContactSectionVariant,
	contactSection,
} from "../variants";

export type { ContactSectionStatus, ContactSectionVariant };

type ContactSectionState = {
	titleId: string;
	formTitleId: string;
	styles: ReturnType<typeof contactSection>;
	value: string | null;
	setValue: (value: string | null) => void;
	selectable: boolean;
	status: ContactSectionStatus;
};

const ContactSectionContext = createContext<ContactSectionState | null>(null);

function useContactSection() {
	const state = useContext(ContactSectionContext);
	if (!state)
		throw new Error("ContactSection parts must be rendered inside a ContactSection.");
	return state;
}

export interface ContactSectionProps
	extends Omit<ComponentProps<"section">, "defaultValue"> {
	/** `split` sets the form beside the copy; `stacked` centres everything in one column. */
	variant?: ContactSectionVariant;
	/** The chosen channel's `value`; setting this, `defaultValue` or `onValueChange` makes channels pickable. */
	value?: string | null;
	defaultValue?: string | null;
	onValueChange?: (value: string | null) => void;
	status?: ContactSectionStatus;
}

/**
 * A contact section from parts: a header, channels that can route the form, and a
 * ContactSectionForm holding your own fields beside a ContactSectionSuccess note.
 */
export function ContactSection({
	variant = "split",
	value: valueProp,
	defaultValue = null,
	onValueChange,
	status = "idle",
	className,
	children,
	...props
}: ContactSectionProps) {
	const titleId = useId();
	const formTitleId = useId();
	const styles = contactSection({ variant });
	const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
	const selectable =
		valueProp !== undefined || defaultValue !== null || onValueChange !== undefined;
	return (
		<ContactSectionContext.Provider
			value={{ titleId, formTitleId, styles, value, setValue, selectable, status }}
		>
			<section
				data-slot="contact-section"
				data-variant={variant}
				data-status={status}
				aria-labelledby={titleId}
				className={cn(styles.root(), className)}
				{...props}
			>
				<div className={styles.inner()}>{children}</div>
			</section>
		</ContactSectionContext.Provider>
	);
}

export function ContactSectionHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="contact-section-header"
			className={cn(useContactSection().styles.header(), className)}
			{...props}
		/>
	);
}

export function ContactSectionTitle({ className, ...props }: ComponentProps<"h2">) {
	const { titleId, styles } = useContactSection();
	return (
		<h2
			data-slot="contact-section-title"
			id={titleId}
			className={cn(styles.title(), className)}
			{...props}
		/>
	);
}

export function ContactSectionDescription({ className, ...props }: ComponentProps<"p">) {
	return (
		<p
			data-slot="contact-section-description"
			className={cn(useContactSection().styles.description(), className)}
			{...props}
		/>
	);
}

/** The channel list; a radio group when the section is pickable, so arrow keys move the choice. */
export function ContactSectionChannels({
	className,
	children,
	"aria-label": label = "Who to contact",
	...props
}: ComponentProps<"ul">) {
	const { styles, selectable, value, setValue } = useContactSection();
	const list = useRef<HTMLUListElement>(null);
	const pill = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		if (selectable && list.current && pill.current)
			return attachRadioPill(
				list.current,
				pill.current,
				'[data-slot="contact-section-channel"]',
			);
	}, [selectable]);
	const items = (
		<ul
			ref={list}
			data-slot="contact-section-channels"
			className={cn(styles.channels(), className)}
			{...props}
		>
			{selectable ? (
				<span ref={pill} aria-hidden className={styles.channelsPill()} />
			) : null}
			{children}
		</ul>
	);
	if (!selectable) return items;
	return (
		<RadioGroup
			aria-label={label}
			value={value ?? ""}
			onValueChange={(next) => setValue(typeof next === "string" && next ? next : null)}
		>
			{items}
		</RadioGroup>
	);
}

// Ties the stretched radio's accessible name to the channel's own title.
const ChannelTitleId = createContext<string | undefined>(undefined);

export interface ContactSectionChannelProps extends ComponentProps<"li"> {
	/** Picks this channel for the form when the section is pickable. */
	value?: string;
}

/** One way to reach you: an icon, a title, a link and a detail line. */
export function ContactSectionChannel({
	value,
	className,
	children,
	...props
}: ContactSectionChannelProps) {
	const { styles, selectable, value: chosen } = useContactSection();
	const titleId = useId();
	const pickable = selectable && value !== undefined;
	return (
		<li
			data-slot="contact-section-channel"
			data-selected={pickable && chosen === value}
			className={cn(styles.channel(), className)}
			{...props}
		>
			{pickable ? (
				<Radio.Root
					value={value}
					data-slot="contact-section-channel-choice"
					aria-labelledby={titleId}
					className={styles.channelChoice()}
				/>
			) : null}
			<ChannelTitleId.Provider value={titleId}>{children}</ChannelTitleId.Provider>
		</li>
	);
}

export function ContactSectionChannelIcon({
	className,
	...props
}: ComponentProps<"span">) {
	return (
		<span
			data-slot="contact-section-channel-icon"
			aria-hidden="true"
			className={cn(useContactSection().styles.channelIcon(), className)}
			{...props}
		/>
	);
}

export function ContactSectionChannelTitle({
	className,
	...props
}: ComponentProps<"h3">) {
	return (
		<h3
			data-slot="contact-section-channel-title"
			id={useContext(ChannelTitleId)}
			className={cn(useContactSection().styles.channelTitle(), className)}
			{...props}
		/>
	);
}

export interface ContactSectionChannelLinkProps extends ComponentProps<"a"> {
	/** A `mailto:`, `tel:` or page URL. */
	href: string;
}

export function ContactSectionChannelLink({
	className,
	...props
}: ContactSectionChannelLinkProps) {
	return (
		<a
			data-slot="contact-section-channel-link"
			className={cn(useContactSection().styles.channelLink(), className)}
			{...props}
		/>
	);
}

export function ContactSectionChannelDetail({
	className,
	...props
}: ComponentProps<"p">) {
	return (
		<p
			data-slot="contact-section-channel-detail"
			className={cn(useContactSection().styles.channelDetail(), className)}
			{...props}
		/>
	);
}

/** The form card; put ContactSectionFields and ContactSectionSuccess inside and handle `onSubmit`. */
export function ContactSectionForm({ className, ...props }: ComponentProps<"form">) {
	const { formTitleId, styles, status } = useContactSection();
	return (
		<form
			data-slot="contact-section-form"
			aria-labelledby={formTitleId}
			aria-busy={status === "submitting" || undefined}
			className={cn(styles.form(), className)}
			{...props}
		/>
	);
}

export function ContactSectionFormHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="contact-section-form-header"
			className={cn(useContactSection().styles.formHeader(), className)}
			{...props}
		/>
	);
}

/** Re-keyed on the chosen channel, so a new title blurs up into place. */
export function ContactSectionFormTitle({
	className,
	children,
	...props
}: ComponentProps<"h3">) {
	const { formTitleId, styles, value } = useContactSection();
	return (
		<h3
			data-slot="contact-section-form-title"
			id={formTitleId}
			className={cn(styles.formTitle(), className)}
			{...props}
		>
			<span key={value ?? ""} className={styles.swap()}>
				{children}
			</span>
		</h3>
	);
}

export function ContactSectionFormDescription({
	className,
	children,
	...props
}: ComponentProps<"p">) {
	const { styles, value } = useContactSection();
	return (
		<p
			data-slot="contact-section-form-description"
			className={cn(styles.formDescription(), className)}
			{...props}
		>
			<span key={value ?? ""} className={styles.swap()}>
				{children}
			</span>
		</p>
	);
}

/** Your fields and submit button; folds away once `status` is `success`. */
export function ContactSectionFields({ className, ...props }: ComponentProps<"div">) {
	const { styles, status } = useContactSection();
	const open = status !== "success";
	return (
		<div
			data-slot="contact-section-fields"
			data-open={open}
			inert={!open}
			className={styles.fold()}
		>
			<div className={cn(styles.foldInner(), className)} {...props} />
		</div>
	);
}

/** The thank-you note; folds in with a drawn check once `status` is `success`. */
export function ContactSectionSuccess({
	className,
	children,
	...props
}: ComponentProps<"div">) {
	const { styles, status } = useContactSection();
	const open = status === "success";
	return (
		<div
			data-slot="contact-section-success"
			data-open={open}
			role="status"
			className={cn("group/success", styles.fold())}
		>
			<div
				aria-hidden={!open || undefined}
				className={cn(styles.foldInner(), styles.success(), className)}
				{...props}
			>
				<span className={styles.successMark()}>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.25"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
						className="size-6"
					>
						<path pathLength={1} d="m5 12.5 4.5 4.5L19 7.5" />
					</svg>
				</span>
				{open ? children : null}
			</div>
		</div>
	);
}
