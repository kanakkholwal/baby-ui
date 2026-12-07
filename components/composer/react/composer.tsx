"use client";

import {
	type ClipboardEvent,
	type ComponentProps,
	createContext,
	type KeyboardEvent,
	type ReactNode,
	useContext,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import {
	Attachment,
	AttachmentContent,
	AttachmentMeta,
	AttachmentName,
	AttachmentOpen,
	AttachmentPreview,
	AttachmentRemove,
	Attachments,
} from "../../attachment/react/attachment";
import { Button } from "../../button/react/button";
import { button } from "../../button/variants";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "../../dropdown-menu/react/dropdown-menu";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import {
	type Mention,
	type MentionChannel,
	type MentionPerson,
	type MentionTriggerConfig,
	type MentionValue,
	syncMentions,
} from "../../mention-input/mention";
import { MentionInput } from "../../mention-input/react/mention-input";
import { Popover, PopoverContent, PopoverTrigger } from "../../popover/react/popover";
import { RadioGroup, RadioGroupItem } from "../../radio-group/react/radio-group";
import { Slider } from "../../slider/react/slider";
import { Spinner } from "../../spinner/react/spinner";
import {
	type ComposerPasteFormat,
	insertAtCaret,
	pastedFiles,
	pastedText,
} from "../paste";
import {
	attachmentStatus,
	type ComposerAttachmentData,
	type ComposerSize,
	type ComposerStatus,
	type ComposerVariant,
	composer,
	submitMode,
} from "../variants";

export type {
	ComposerAttachmentData,
	ComposerPasteFormat,
	ComposerSize,
	ComposerStatus,
	ComposerVariant,
};

type Ctx = {
	draft: MentionValue;
	setDraft: (next: MentionValue) => void;
	submit: () => void;
	canSubmit: boolean;
	disabled: boolean;
	busy: boolean;
	status: ComposerStatus;
	onStop?: () => void;
	onRetry?: () => void;
	size: ComposerSize;
	onAttach?: (files: File[]) => void;
	pasteFormat: ComposerPasteFormat;
	styles: ReturnType<typeof composer>;
};
const ComposerCtx = createContext<Ctx | null>(null);

function useComposer(part: string): Ctx {
	const ctx = useContext(ComposerCtx);
	if (!ctx) throw new Error(`${part} must be used inside <Composer>`);
	return ctx;
}

const NO_MENTIONS: Mention[] = [];

export interface ComposerProps
	extends Omit<ComponentProps<"form">, "onSubmit" | "defaultValue"> {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	mentions?: Mention[];
	defaultMentions?: Mention[];
	onMentionsChange?: (mentions: Mention[]) => void;
	/** Called with the trimmed text and its mentions; the draft then clears. */
	onSubmit?: (value: string, detail: { mentions: Mention[] }) => void;
	/** Where the reply is: `sending` waits, `thinking` and `streaming` offer stop, `error` offers retry. */
	status?: ComposerStatus;
	onStop?: () => void;
	/** With `status="error"`, the submit button retries through this. */
	onRetry?: () => void;
	disabled?: boolean;
	variant?: ComposerVariant;
	size?: ComposerSize;
	/** Receives files pasted into the field, such as a copied screenshot. Leave it out to ignore them. */
	onAttach?: (files: File[]) => void;
	/** `plain` pastes text only; `markdown` keeps bold, links, lists and code from rich text. */
	pasteFormat?: ComposerPasteFormat;
	/** Empty the field after a send; turn it off where people refine the same prompt. */
	clearOnSubmit?: boolean;
}

/** The root card: ComposerHeader, ComposerContent and ComposerFooter stack inside it. */
export function Composer({
	value,
	defaultValue = "",
	onValueChange,
	mentions,
	defaultMentions = NO_MENTIONS,
	onMentionsChange,
	onSubmit,
	status = "idle",
	onStop,
	onRetry,
	disabled = false,
	variant = "framed",
	size = "default",
	onAttach,
	pasteFormat = "plain",
	clearOnSubmit = true,
	className,
	children,
	...props
}: ComposerProps) {
	const [text, setText] = useControllable(value, defaultValue, onValueChange);
	const [marks, setMarks] = useControllable(mentions, defaultMentions, onMentionsChange);
	// Highlights follow the text, so a value replaced from outside drops stale mentions.
	const draft = syncMentions({ text, mentions: marks });
	const setDraft = (next: MentionValue) => {
		if (next.text !== text) setText(next.text);
		if (next.mentions !== marks) setMarks(next.mentions);
	};
	const busy = status === "sending" || status === "thinking" || status === "streaming";
	const canSubmit = text.trim() !== "" && !disabled && !busy;
	const submit = () => {
		if (!canSubmit) return;
		// Trimming the front shifts every offset, so the mentions move with it.
		const lead = text.length - text.trimStart().length;
		onSubmit?.(text.trim(), {
			mentions: draft.mentions.map((m) => ({
				...m,
				start: m.start - lead,
				end: m.end - lead,
			})),
		});
		if (clearOnSubmit) setDraft({ text: "", mentions: NO_MENTIONS });
	};
	const styles = composer({ variant, size, status });
	return (
		<ComposerCtx.Provider
			value={{
				draft,
				setDraft,
				submit,
				canSubmit,
				disabled,
				busy,
				status,
				onStop,
				onRetry,
				size,
				onAttach,
				pasteFormat,
				styles,
			}}
		>
			<form
				data-slot="composer"
				data-variant={variant}
				data-status={status}
				data-disabled={disabled || undefined}
				aria-busy={busy}
				className={cn(styles.root(), className)}
				{...props}
				onSubmit={(event) => {
					event.preventDefault();
					submit();
				}}
			>
				{children}
			</form>
		</ComposerCtx.Provider>
	);
}

export interface ComposerHeaderProps extends ComponentProps<"div"> {
	/** Tiles to show; pass children instead to render your own. */
	attachments?: ComposerAttachmentData[];
	onRemoveAttachment?: (id: string) => void;
	/** Makes every tile a button, for your own preview or lightbox. */
	onOpenAttachment?: (attachment: ComposerAttachmentData) => void;
}

/** The attachment strip above the text. It eases open with its first attachment and shut after its last. */
export function ComposerHeader({
	attachments,
	onRemoveAttachment,
	onOpenAttachment,
	className,
	children,
	...props
}: ComposerHeaderProps) {
	const { styles } = useComposer("ComposerHeader");
	const [open, setOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);
	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const update = () => setOpen(!!el.querySelector("[data-slot=attachment]"));
		update();
		const observer = new MutationObserver(update);
		observer.observe(el, { childList: true, subtree: true });
		return () => observer.disconnect();
	}, []);
	return (
		<div
			data-slot="composer-header"
			data-open={open}
			inert={!open}
			className={cn(styles.header(), className)}
			{...props}
		>
			<div className={styles.headerInner()}>
				<div ref={ref} className={styles.strip()}>
					<Attachments>
						{attachments?.map((attachment) => (
							<ComposerAttachment
								key={attachment.id}
								attachment={attachment}
								onRemove={
									onRemoveAttachment ? () => onRemoveAttachment(attachment.id) : undefined
								}
								onOpen={onOpenAttachment ? () => onOpenAttachment(attachment) : undefined}
							/>
						))}
						{children}
					</Attachments>
				</div>
			</div>
		</div>
	);
}

/** One data entry rendered with the Attachment parts; render Attachment yourself for anything else. */
export function ComposerAttachment({
	attachment: { name, kind, src, progress, error },
	onRemove,
	onOpen,
}: {
	attachment: ComposerAttachmentData;
	/** Runs after the attachment folds shut. */
	onRemove?: () => void;
	/** Makes the attachment a button, for your own preview or lightbox. */
	onOpen?: () => void;
}) {
	return (
		<Attachment
			name={name}
			kind={kind}
			status={attachmentStatus({ progress, error })}
			progress={progress}
			labels={typeof error === "string" ? { error } : undefined}
		>
			{onOpen ? <AttachmentOpen onClick={onOpen} /> : null}
			<AttachmentPreview src={src} />
			<AttachmentContent>
				<AttachmentName />
				<AttachmentMeta />
			</AttachmentContent>
			{onRemove ? <AttachmentRemove onClick={onRemove} /> : null}
		</Attachment>
	);
}

export interface ComposerContentProps {
	placeholder?: string;
	minRows?: number;
	/** Past this many lines the text scrolls. */
	maxRows?: number;
	/** Offered after `@`; leave it out to turn person mentions off. */
	people?: MentionPerson[];
	/** Offered after `#`; leave it out to turn channel mentions off. */
	channels?: MentionChannel[];
	/** Other trigger characters, e.g. `/` for commands. */
	triggers?: MentionTriggerConfig[];
	onMentionAdd?: (mention: Mention) => void;
	/** Called when a mention in the text is clicked. */
	onMentionClick?: (mention: Mention) => void;
	/** Preview shown on hover, or while the caret rests against a mention. */
	renderMentionCard?: (mention: Mention) => ReactNode;
	maxSuggestions?: number;
	/** Names the field for assistive tech. */
	label?: string;
	className?: string;
	/** Trailing controls inside the field, such as ComposerSubmit in the split design. */
	children?: ReactNode;
}

/** The text field. Enter sends, Shift+Enter breaks the line; `@` and `#` open suggestions. */
export function ComposerContent({
	placeholder = "Ask the agent to do something…",
	minRows = 1,
	maxRows = 8,
	people,
	channels,
	triggers,
	onMentionAdd,
	onMentionClick,
	renderMentionCard,
	maxSuggestions,
	label = "Prompt",
	className,
	children,
}: ComposerContentProps) {
	const ctx = useComposer("ComposerContent");
	const { draft, setDraft, submit, disabled, size, styles } = ctx;
	// Escape stops a reply in flight; an open mention list claims it first.
	const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key !== "Escape" || event.nativeEvent.isComposing || event.defaultPrevented)
			return;
		if (!ctx.busy || !ctx.onStop) return;
		event.preventDefault();
		ctx.onStop();
	};
	const onPaste = (event: ClipboardEvent<HTMLDivElement>) => {
		const area = event.target;
		if (!(area instanceof HTMLTextAreaElement)) return;
		const files = pastedFiles(event.clipboardData);
		if (files.length && ctx.onAttach) {
			event.preventDefault();
			ctx.onAttach(files);
			return;
		}
		const text = pastedText(event.clipboardData, ctx.pasteFormat);
		if (text === null) return;
		event.preventDefault();
		insertAtCaret(area, text);
	};
	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: listens for keys and pastes bubbling from the textarea
		<div
			data-slot="composer-content"
			className={cn(styles.content(), className)}
			onKeyDown={onKeyDown}
			onPaste={onPaste}
		>
			<div className={styles.contentField()}>
				<MentionInput
					variant="ghost"
					side="top"
					size={size}
					value={draft}
					onValueChange={setDraft}
					people={people}
					channels={channels}
					triggers={triggers}
					onMentionAdd={onMentionAdd}
					onMentionClick={
						onMentionClick ? (mention) => onMentionClick(mention) : undefined
					}
					renderMentionCard={renderMentionCard}
					maxSuggestions={maxSuggestions}
					submitOnEnter
					onSubmit={submit}
					placeholder={placeholder}
					minRows={minRows}
					maxRows={maxRows}
					disabled={disabled}
					aria-label={label}
				/>
			</div>
			{children}
		</div>
	);
}

/** The bottom row: ComposerFooterStart on the left, ComposerFooterEnd on the right. It never wraps. */
export function ComposerFooter({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useComposer("ComposerFooter");
	return (
		<div
			data-slot="composer-footer"
			className={cn(styles.footer(), className)}
			{...props}
		/>
	);
}

/** Actions, the mode and anything else; it gives way first when space runs out. */
export function ComposerFooterStart({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useComposer("ComposerFooterStart");
	return (
		<div
			data-slot="composer-footer-start"
			className={cn(styles.footerStart(), className)}
			{...props}
		/>
	);
}

/** A short centred line between start and end, such as a disclaimer; hidden on narrow screens. */
export function ComposerFooterNote({ className, ...props }: ComponentProps<"p">) {
	const { styles } = useComposer("ComposerFooterNote");
	return (
		<p
			data-slot="composer-footer-note"
			className={cn(styles.footerNote(), className)}
			{...props}
		/>
	);
}

/** The model, voice and send; it keeps its full width. */
export function ComposerFooterEnd({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useComposer("ComposerFooterEnd");
	return (
		<div
			data-slot="composer-footer-end"
			className={cn(styles.footerEnd(), className)}
			{...props}
		/>
	);
}

export interface ComposerActionsProps
	extends Omit<ComponentProps<typeof DropdownMenu>, "children"> {
	/** Names the plus button. */
	label?: string;
	className?: string;
	children?: ReactNode;
}

/** The plus button and its menu: sections of ComposerMenuLabel and ComposerMenuItem rows. */
export function ComposerActions({
	label = "Add to prompt",
	className,
	children,
	...props
}: ComposerActionsProps) {
	const { disabled, styles } = useComposer("ComposerActions");
	return (
		<DropdownMenu {...props}>
			<DropdownMenuTrigger
				data-composer="actions"
				aria-label={label}
				disabled={disabled}
				className={cn(
					button({ variant: "ghost", size: "icon" }),
					styles.actionsTrigger(),
					className,
				)}
			>
				<svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4">
					<path
						d="M8 3.5v9M3.5 8h9"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
					/>
				</svg>
			</DropdownMenuTrigger>
			<DropdownMenuContent side="top" align="start" className={styles.menu()}>
				{children}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

/** A section heading above a run of rows. */
export function ComposerMenuLabel({
	className,
	...props
}: ComponentProps<typeof DropdownMenuLabel>) {
	const { styles } = useComposer("ComposerMenuLabel");
	return <DropdownMenuLabel className={cn(styles.menuLabel(), className)} {...props} />;
}

export function ComposerMenuSeparator(
	props: ComponentProps<typeof DropdownMenuSeparator>,
) {
	return <DropdownMenuSeparator {...props} />;
}

/** One row: a ComposerMenuIcon, a ComposerMenuTitle and optionally a ComposerMenuHint. `active` marks the current choice. */
export function ComposerMenuItem({
	active = false,
	className,
	children,
	...props
}: ComponentProps<typeof DropdownMenuItem> & { active?: boolean }) {
	const { styles } = useComposer("ComposerMenuItem");
	return (
		<DropdownMenuItem
			data-active={active || undefined}
			aria-current={active || undefined}
			className={cn(styles.menuRow(), className)}
			{...props}
		>
			{children}
			{active ? (
				<svg viewBox="0 0 16 16" fill="none" aria-hidden className={styles.menuCheck()}>
					<path
						d="m3.5 8.5 3 3 6-7"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			) : null}
		</DropdownMenuItem>
	);
}

export function ComposerMenuIcon({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useComposer("ComposerMenuIcon");
	return <span aria-hidden className={cn(styles.menuIcon(), className)} {...props} />;
}

/** Stacks a ComposerMenuTitle over its ComposerMenuHint, for two-line rows. */
export function ComposerMenuText({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useComposer("ComposerMenuText");
	return (
		<span
			data-slot="composer-menu-text"
			className={cn(styles.menuText(), className)}
			{...props}
		/>
	);
}

export function ComposerMenuTitle({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useComposer("ComposerMenuTitle");
	return (
		<span
			data-slot="composer-menu-title"
			className={cn(styles.menuTitle(), className)}
			{...props}
		/>
	);
}

export function ComposerMenuHint({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useComposer("ComposerMenuHint");
	return (
		<span
			data-slot="composer-menu-hint"
			className={cn(styles.menuHint(), className)}
			{...props}
		/>
	);
}

/** A small footer control. `menu` adds a chevron for a dropdown trigger. */
export function ComposerChip({
	icon,
	menu = false,
	className,
	children,
	...props
}: ComponentProps<"button"> & { icon?: ReactNode; menu?: boolean }) {
	const { styles } = useComposer("ComposerChip");
	return (
		<button
			type="button"
			data-slot="composer-chip"
			className={cn(styles.chip(), className)}
			{...props}
		>
			{icon}
			<span>{children}</span>
			{menu ? <Glyph d={CHEVRON} /> : null}
		</button>
	);
}

/** The mode chip, such as permissions; render it as a DropdownMenuTrigger. */
export function ComposerMode(props: ComponentProps<typeof ComposerChip>) {
	return <ComposerChip data-composer="mode" menu {...props} />;
}

/** The model picker: a popover with a trigger, a list of models and an effort slider. */
export function ComposerModelPicker(props: ComponentProps<typeof Popover>) {
	return <Popover {...props} />;
}

/** The chip that opens the picker; it locks while a reply is on its way. */
export function ComposerModelTrigger({
	className,
	children,
	...props
}: ComponentProps<typeof PopoverTrigger>) {
	const { disabled, busy, styles } = useComposer("ComposerModelTrigger");
	return (
		<PopoverTrigger
			disabled={disabled || busy}
			className={cn(styles.modelTrigger(), className)}
			{...props}
		>
			<span>{children}</span>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden
				className="size-4 shrink-0"
			>
				<path d={CHEVRON} />
			</svg>
		</PopoverTrigger>
	);
}

export function ComposerModelContent({
	className,
	...props
}: ComponentProps<typeof PopoverContent>) {
	const { styles } = useComposer("ComposerModelContent");
	return (
		<PopoverContent
			side="top"
			align="end"
			className={cn(styles.modelContent(), className)}
			{...props}
		/>
	);
}

export function ComposerModelLabel({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useComposer("ComposerModelLabel");
	return <div className={cn(styles.menuLabel(), className)} {...props} />;
}

/** The radio list of models; its value is the chosen model. */
export function ComposerModelGroup({
	className,
	...props
}: ComponentProps<typeof RadioGroup>) {
	return <RadioGroup size="sm" className={cn("gap-0.5", className)} {...props} />;
}

export function ComposerModelItem({
	className,
	...props
}: ComponentProps<typeof RadioGroupItem>) {
	const { styles } = useComposer("ComposerModelItem");
	return <RadioGroupItem className={cn(styles.modelItem(), className)} {...props} />;
}

export interface ComposerEffortProps {
	value?: number;
	defaultValue?: number;
	onValueChange?: (value: number) => void;
	/** How many notches the track has. */
	levels?: number;
	label?: string;
	/** Names the chosen notch; defaults to its number. */
	format?: (value: number) => string;
	lowLabel?: string;
	highLabel?: string;
	className?: string;
}

/** A notched slider for how hard the model thinks. */
export function ComposerEffort({
	value,
	defaultValue = 0,
	onValueChange,
	levels = 6,
	label = "Effort",
	format = (n) => String(n + 1),
	lowLabel = "Faster",
	highLabel = "Smarter",
	className,
}: ComposerEffortProps) {
	const { styles } = useComposer("ComposerEffort");
	const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
	const notches = Array.from({ length: levels }, (_, n) => n);
	return (
		<div className={cn(styles.effort(), className)}>
			<div className={styles.effortHeader()}>
				<span>{label}</span>
				<span className={styles.effortValue()}>{format(current)}</span>
			</div>
			<div className={styles.effortEnds()}>
				<span>{lowLabel}</span>
				<span>{highLabel}</span>
			</div>
			<div className="relative">
				<Slider
					variant="track"
					size="sm"
					orientation="horizontal"
					label={label}
					min={0}
					max={levels - 1}
					step={1}
					value={current}
					onValueChange={(next) =>
						setCurrent(Array.isArray(next) ? (next[0] ?? 0) : next)
					}
					className={styles.effortTrack()}
				/>
				<span aria-hidden className={styles.effortNotches()}>
					{notches.map((n) => (
						<span key={n} className={styles.effortNotch()} />
					))}
				</span>
			</div>
		</div>
	);
}

export interface ComposerSubmitProps {
	sendLabel?: string;
	waitLabel?: string;
	stopLabel?: string;
	retryLabel?: string;
	className?: string;
}

/** Follows `status`: send while idle, a spinner while sending, stop while thinking or streaming, retry on error. */
export function ComposerSubmit({
	sendLabel = "Send prompt",
	waitLabel = "Sending",
	stopLabel = "Stop generating",
	retryLabel = "Retry",
	className,
}: ComposerSubmitProps) {
	const { status, onStop, onRetry, canSubmit, styles } = useComposer("ComposerSubmit");
	const mode = submitMode(status, !!onRetry);
	const label = { send: sendLabel, wait: waitLabel, stop: stopLabel, retry: retryLabel }[
		mode
	];
	return (
		<Button
			type={mode === "send" ? "submit" : "button"}
			size="icon"
			data-slot="composer-submit"
			data-mode={mode}
			onClick={mode === "stop" ? onStop : mode === "retry" ? onRetry : undefined}
			disabled={
				mode === "send" ? !canSubmit : mode === "stop" ? !onStop : mode === "wait"
			}
			aria-label={label}
			className={cn(styles.submit(), className)}
		>
			{/* Keyed, so each icon swaps in with a rise instead of cutting. */}
			<span key={`${mode}-${status}`} className={styles.submitIcon()}>
				{mode === "wait" ? (
					<Spinner size="sm" label={waitLabel} />
				) : mode === "stop" ? (
					<svg viewBox="0 0 20 20" aria-hidden className="size-5">
						{status === "thinking" ? (
							<circle
								cx="10"
								cy="10"
								r="8.5"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeDasharray="14 40"
								strokeLinecap="round"
								className="origin-center animate-spin opacity-70 motion-reduce:animate-none"
							/>
						) : null}
						<rect x="6.5" y="6.5" width="7" height="7" rx="1.5" fill="currentColor" />
					</svg>
				) : (
					<svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4">
						<path
							d={mode === "retry" ? RETRY : SEND}
							stroke="currentColor"
							strokeWidth="1.6"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				)}
			</span>
		</Button>
	);
}

function Glyph({ d }: { d: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<path d={d} />
		</svg>
	);
}

const SEND = "M8 13V3.5M4 7l4-4 4 4";
const RETRY = "M2.8 8a5.2 5.2 0 1 0 1.6-3.8L2.8 5.8M2.8 2.5v3.3h3.3";
const CHEVRON = "m6 9 6 6 6-6";
