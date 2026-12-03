"use client";

import type { ComponentProps, ReactNode } from "react";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { Button } from "../../button/react/button";
import { Empty } from "../../empty/react/empty";
import { cn } from "../../lib/cn";
import { ScrollArea } from "../../scroll-area/react/scroll-area";
import { createRail, type RailState } from "../rail";
import {
	type ConversationSize,
	type ConversationVariant,
	conversation,
	conversationRail,
} from "../variants";

export type { ConversationSize, ConversationVariant };

type ConversationCtx = {
	follow: boolean;
	setFollow: (value: boolean) => void;
	atBottom: boolean;
	setAtBottom: (value: boolean) => void;
	threshold: number;
	viewportRef: React.MutableRefObject<HTMLDivElement | null>;
	scrollingToBottomRef: React.MutableRefObject<boolean>;
	scrollToBottom: (behavior?: ScrollBehavior) => void;
	variant: ConversationVariant;
	styles: ReturnType<typeof conversation>;
	viewport: HTMLDivElement | null;
	setViewport: (el: HTMLDivElement | null) => void;
};

const ConversationContext = createContext<ConversationCtx | null>(null);

function useConversation() {
	const ctx = useContext(ConversationContext);
	if (!ctx) throw new Error("Conversation parts must be used inside <Conversation>");
	return ctx;
}

export interface ConversationProps extends Omit<ComponentProps<"div">, "children"> {
	children?: ReactNode;
	/** Auto-follow stays engaged while the reader is within this many px of the bottom. */
	threshold?: number;
	/** Fires when the reader leaves the newest message (false) or returns to it (true). */
	onFollowChange?: (following: boolean) => void;
	/** `framed` is Card's rim around the transcript, with the footer in the rim; `plain` has no surface. */
	variant?: ConversationVariant;
	/** How wide the transcript column grows before it centres. */
	size?: ConversationSize;
}

/** Follows new turns while the reader is already at the bottom, and stops the moment
 * they scroll up: yanking someone back down mid-read is a common transcript bug. */
export function Conversation({
	children,
	threshold = 80,
	onFollowChange,
	variant = "plain",
	size = "default",
	className,
	...props
}: ConversationProps) {
	const styles = conversation({ variant, size });
	const [follow, setFollow] = useState(true);
	const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
	const reported = useRef(true);
	const onFollowRef = useRef(onFollowChange);
	onFollowRef.current = onFollowChange;
	useEffect(() => {
		if (reported.current === follow) return;
		reported.current = follow;
		onFollowRef.current?.(follow);
	}, [follow]);
	const [atBottom, setAtBottom] = useState(true);
	const viewportRef = useRef<HTMLDivElement | null>(null);
	const scrollingToBottomRef = useRef(false);

	const scrollToBottom = useCallback((behavior: ScrollBehavior = "auto") => {
		setFollow(true);
		scrollingToBottomRef.current = behavior === "smooth";
		const el = viewportRef.current;
		if (!el) {
			scrollingToBottomRef.current = false;
			return;
		}
		el.scrollTo({ top: el.scrollHeight, behavior });
	}, []);

	const ctx = useMemo<ConversationCtx>(
		() => ({
			follow,
			setFollow,
			atBottom,
			setAtBottom,
			threshold,
			viewportRef,
			scrollingToBottomRef,
			scrollToBottom,
			variant,
			styles,
			viewport,
			setViewport,
		}),
		[follow, atBottom, threshold, scrollToBottom, variant, styles, viewport],
	);

	return (
		<ConversationContext.Provider value={ctx}>
			<div
				data-slot="conversation"
				data-state={follow ? "following" : "paused"}
				data-variant={variant}
				data-size={size}
				className={cn(styles.root(), className)}
				{...props}
			>
				{children}
			</div>
		</ConversationContext.Provider>
	);
}

export interface ConversationContentProps {
	children?: ReactNode;
	className?: string;
	transcriptClassName?: string;
	"aria-label"?: string;
}

/** The scrollable region itself: a `role="log"` live region so screen readers announce
 * new turns, wrapping children in a centred transcript column. */
export function ConversationContent({
	children,
	className,
	transcriptClassName,
	"aria-label": ariaLabel = "Conversation",
}: ConversationContentProps) {
	const {
		follow,
		setFollow,
		setAtBottom,
		threshold,
		viewportRef,
		scrollingToBottomRef,
		setViewport,
		styles,
	} = useConversation();
	const [scrollable, setScrollable] = useState(false);
	const previousScrollTop = useRef(0);
	const userScrollIntent = useRef(false);
	const transcriptRef = useRef<HTMLDivElement | null>(null);

	const isNearBottom = useCallback(
		(el: HTMLDivElement) => {
			const remaining = el.scrollHeight - el.clientHeight - el.scrollTop;
			return remaining <= Math.max(0, threshold);
		},
		[threshold],
	);

	const measure = useCallback(
		(el: HTMLDivElement) => {
			setScrollable(el.scrollHeight - el.clientHeight > 1);
			const nearBottom = isNearBottom(el);
			setAtBottom(nearBottom);
			if (nearBottom) {
				setFollow(true);
				scrollingToBottomRef.current = false;
			}
			return nearBottom;
		},
		[isNearBottom, setAtBottom, setFollow, scrollingToBottomRef],
	);

	const handleScroll = useCallback(
		(el: HTMLDivElement) => {
			const nextScrollTop = el.scrollTop;
			const nearBottom = measure(el);
			if (
				!nearBottom &&
				(userScrollIntent.current ||
					(!scrollingToBottomRef.current &&
						nextScrollTop < previousScrollTop.current - 1))
			) {
				setFollow(false);
				scrollingToBottomRef.current = false;
			}
			previousScrollTop.current = nextScrollTop;
			userScrollIntent.current = false;
		},
		[measure, setFollow, scrollingToBottomRef],
	);

	useEffect(() => {
		const el = viewportRef.current;
		if (!el) return;
		previousScrollTop.current = el.scrollTop;
		measure(el);

		const observer = new ResizeObserver(() => {
			if (follow) {
				scrollingToBottomRef.current = false;
				el.scrollTop = el.scrollHeight;
			} else {
				measure(el);
			}
		});
		observer.observe(el);
		if (transcriptRef.current) observer.observe(transcriptRef.current);
		return () => observer.disconnect();
	}, [measure, follow, viewportRef, scrollingToBottomRef]);

	// Keep pinned to the bottom while following, without waiting for the next resize tick.
	useEffect(() => {
		const el = viewportRef.current;
		if (!el || !follow || scrollingToBottomRef.current) return;
		el.scrollTop = el.scrollHeight;
	});

	return (
		<ScrollArea
			data-slot="conversation-content"
			data-state={follow ? "following" : "paused"}
			maxHeight="none"
			className={cn(styles.content(), className)}
			viewportRef={(el) => {
				viewportRef.current = el;
				setViewport(el);
			}}
			viewportProps={{
				role: "log",
				"aria-label": ariaLabel,
				"aria-live": "polite",
				"aria-relevant": "additions text",
				tabIndex: scrollable ? 0 : undefined,
				className:
					"[scrollbar-gutter:stable] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring/50",
				onScroll: (event) => handleScroll(event.currentTarget),
				onWheel: () => {
					userScrollIntent.current = true;
				},
				onTouchStart: () => {
					userScrollIntent.current = true;
				},
				onPointerDown: () => {
					userScrollIntent.current = true;
				},
			}}
		>
			<div
				ref={transcriptRef}
				data-slot="conversation-transcript"
				className={cn(styles.transcript(), transcriptClassName)}
			>
				{children}
			</div>
		</ScrollArea>
	);
}

/** The strip under the transcript, for a Composer. It stays put while the transcript scrolls. */
export function ConversationFooter({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useConversation();
	return (
		<div
			data-slot="conversation-footer"
			className={cn(styles.footer(), className)}
			{...props}
		/>
	);
}

/** Placeholder before the first turn: an Empty, so compose it from EmptyHeader, EmptyTitle and friends. */
export function ConversationEmpty({ className, ...props }: ComponentProps<typeof Empty>) {
	return (
		<Empty
			data-slot="conversation-empty"
			size="sm"
			className={cn("min-h-48", className)}
			{...props}
		/>
	);
}

export interface ConversationScrollButtonProps
	extends Omit<ComponentProps<"button">, "children" | "type" | "onClick"> {
	label?: string;
	onClick?: () => void;
}

/** Appears once the reader has scrolled away from the bottom; scrolling back down
 * re-engages auto-follow. */
export function ConversationScrollButton({
	label = "Scroll to latest message",
	className,
	onClick,
	...props
}: ConversationScrollButtonProps) {
	const { follow, atBottom, scrollToBottom, styles } = useConversation();
	const visible = !follow && !atBottom;

	return (
		<div className={styles.scrollDock()}>
			<Button
				type="button"
				variant="secondary"
				size="icon"
				roundness="full"
				data-slot="conversation-scroll-button"
				data-state={visible ? "visible" : "hidden"}
				aria-label={label}
				aria-hidden={!visible}
				disabled={!visible}
				tabIndex={visible ? undefined : -1}
				onClick={() => {
					const reducedMotion = window.matchMedia(
						"(prefers-reduced-motion: reduce)",
					).matches;
					scrollToBottom(reducedMotion ? "auto" : "smooth");
					onClick?.();
				}}
				className={cn(styles.scrollButton(), className)}
				{...props}
			>
				<svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4">
					<path
						d="M8 3.5V13M4 9l4 4 4-4"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</Button>
		</div>
	);
}

export interface ConversationRailProps {
	/** Names each tick, e.g. the speaker; defaults to "Message 3". */
	label?: (index: number) => string;
	className?: string;
}

/** A tick per message down the right edge: the current one widens, and a tick jumps to its message. */
export function ConversationRail({
	label = (index) => `Message ${index + 1}`,
	className,
}: ConversationRailProps) {
	const { viewport } = useConversation();
	const styles = conversationRail();
	const [state, setState] = useState<RailState>({ count: 0, active: -1 });
	const rail = useRef<ReturnType<typeof createRail> | null>(null);
	useEffect(() => {
		if (!viewport) return;
		const created = createRail(viewport, setState);
		rail.current = created;
		return () => created.destroy();
	}, [viewport]);
	if (state.count < 2) return null;
	return (
		<nav
			data-slot="conversation-rail"
			aria-label="Messages"
			className={cn(styles.root(), className)}
		>
			{Array.from({ length: state.count }, (_, i) => (
				<button
					// Messages have no id of their own here; position is the identity.
					// biome-ignore lint/suspicious/noArrayIndexKey: one tick per message, in order.
					key={i}
					type="button"
					aria-label={label(i)}
					aria-current={i === state.active ? "location" : undefined}
					data-active={i === state.active || undefined}
					onClick={() => rail.current?.jump(i)}
					className={styles.tick()}
				>
					<span aria-hidden className={styles.bar()} />
				</button>
			))}
		</nav>
	);
}
