"use client";

import {
	type ComponentProps,
	type CSSProperties,
	createContext,
	type ReactNode,
	useContext,
	useRef,
	useState,
} from "react";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "../../collapsible/react/collapsible";
import { cn } from "../../lib/cn";
import {
	type ExpandableCardSize,
	type ExpandableCardVariant,
	expandableCard,
} from "../variants";

export type { ExpandableCardSize, ExpandableCardVariant };

type Ctx = { variant: ExpandableCardVariant; size: ExpandableCardSize };

const ExpandableCardContext = createContext<Ctx | null>(null);

function useExpandableCard(part: string) {
	const context = useContext(ExpandableCardContext);
	if (!context) throw new Error(`${part} must be inside ExpandableCard`);
	return context;
}

export interface ExpandableCardProps {
	children: ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Closed width cap in px; never wider than the container. Fills it when omitted. */
	width?: number;
	/** Open width cap in px, so the card can grow sideways. Defaults to `width`. */
	expandedWidth?: number;
	variant?: ExpandableCardVariant;
	size?: ExpandableCardSize;
	className?: string;
}

/** A card that opens in place: width and height grow on one spring, and Escape closes it. */
export function ExpandableCard({
	children,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	width,
	expandedWidth,
	variant = "framed",
	size = "default",
	className,
}: ExpandableCardProps) {
	const [ownOpen, setOwnOpen] = useState(defaultOpen);
	const open = openProp ?? ownOpen;
	const trackRef = useRef<HTMLDivElement>(null);
	const setOpen = (next: boolean) => {
		if (openProp === undefined) setOwnOpen(next);
		onOpenChange?.(next);
	};
	const closedCap = width ? `${width}px` : "100%";
	const vars = {
		"--ec-w": closedCap,
		"--ec-xw": expandedWidth ? `${expandedWidth}px` : closedCap,
	} as CSSProperties;

	return (
		<ExpandableCardContext.Provider value={{ variant, size }}>
			{/* Catches Escape bubbling up from the trigger or the panel; the track takes no focus. */}
			{/* biome-ignore lint/a11y/noStaticElementInteractions: a key listener, not a control */}
			<div
				ref={trackRef}
				data-slot="expandable-card"
				data-variant={variant}
				className={expandableCard().track()}
				style={vars}
				onKeyDown={(event) => {
					if (event.key !== "Escape" || !open) return;
					event.preventDefault();
					setOpen(false);
					trackRef.current
						?.querySelector<HTMLElement>("[data-slot=collapsible-trigger]")
						?.focus();
				}}
			>
				<Collapsible
					open={open}
					onOpenChange={setOpen}
					className={cn(expandableCard({ variant }).card(), className)}
				>
					{children}
				</Collapsible>
			</div>
		</ExpandableCardContext.Provider>
	);
}

/** The header, and the button that opens the card; a turning chip closes the row. */
export function ExpandableCardTrigger({
	className,
	children,
	...props
}: ComponentProps<typeof CollapsibleTrigger>) {
	const { variant, size } = useExpandableCard("ExpandableCardTrigger");
	const s = expandableCard({ variant, size });
	return (
		<CollapsibleTrigger className={cn(s.trigger(), className)} {...props}>
			{children}
			<span data-slot="expandable-card-chip" aria-hidden className={s.chip()}>
				<svg
					aria-hidden
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.6"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<path d="m4 6 4 4 4-4" />
				</svg>
			</span>
		</CollapsibleTrigger>
	);
}

export function ExpandableCardMedia({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="expandable-card-media"
			aria-hidden
			className={cn(expandableCard().media(), className)}
			{...props}
		/>
	);
}

export function ExpandableCardText({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="expandable-card-text"
			className={cn(expandableCard().text(), className)}
			{...props}
		/>
	);
}

export function ExpandableCardTitle({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="expandable-card-title"
			className={cn(expandableCard().title(), className)}
			{...props}
		/>
	);
}

/** One summary line; wrap a changing value in TextTransition to animate it. */
export function ExpandableCardDescription({
	className,
	...props
}: ComponentProps<"span">) {
	return (
		<span
			data-slot="expandable-card-description"
			className={cn(expandableCard().description(), className)}
			{...props}
		/>
	);
}

/** Trailing detail before the chip: a status badge, a count, an avatar stack. */
export function ExpandableCardAside({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="expandable-card-aside"
			className={cn(expandableCard().aside(), className)}
			{...props}
		/>
	);
}

/** The details; they rise in once the card has room and leave first on close. */
export function ExpandableCardContent({
	className,
	children,
}: {
	className?: string;
	children?: ReactNode;
}) {
	const { variant, size } = useExpandableCard("ExpandableCardContent");
	const s = expandableCard({ variant, size });
	return (
		<CollapsibleContent className={s.panel()}>
			<div data-slot="expandable-card-content" className={cn(s.body(), className)}>
				{children}
			</div>
		</CollapsibleContent>
	);
}

/** Actions at the foot of the details. */
export function ExpandableCardFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="expandable-card-footer"
			className={cn(expandableCard().footer(), className)}
			{...props}
		/>
	);
}
