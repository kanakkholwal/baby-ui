"use client";

import {
	type ComponentProps,
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "../../accordion/react/accordion";
import { Button } from "../../button/react/button";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import { SearchInput } from "../../search-input/react/search-input";
import { ToggleGroup, ToggleGroupItem } from "../../toggle-group/react/toggle-group";
import {
	type FaqItem,
	faqAnchor,
	faqCategories,
	faqCategory,
	faqFromHash,
	faqHint,
	faqKey,
	faqMatches,
	highlightParts,
} from "../faq";
import { type FaqSectionVariant, faqSection } from "../variants";

export type { FaqItem, FaqSectionVariant };

type FaqSectionState = {
	items: FaqItem[];
	variant: FaqSectionVariant;
	type: "single" | "multiple";
	titleId: string;
	categories: string[];
	open: string[];
	setOpen: (next: string | string[]) => void;
	topic: string;
	setTopic: (next: string | string[]) => void;
	text: string;
	setText: (next: string) => void;
	shown: FaqItem[];
	styles: ReturnType<typeof faqSection>;
};

const FaqSectionContext = createContext<FaqSectionState | null>(null);

function useFaqSection() {
	const state = useContext(FaqSectionContext);
	if (!state) throw new Error("FaqSection parts must be rendered inside a FaqSection.");
	return state;
}

export interface FaqSectionProps extends Omit<ComponentProps<"section">, "children"> {
	items: FaqItem[];
	/** One centred `accordion`, a topic rail in `columns`, `search` filtering, or a pinned `split` header. */
	variant?: FaqSectionVariant;
	/** Several answers open at once. */
	type?: "single" | "multiple";
	/** Open item ids (an item's `id`, else its question). */
	value?: string[];
	onValueChange?: (value: string[]) => void;
	/** Active topic in the columns variant. */
	category?: string;
	onCategoryChange?: (category: string) => void;
	/** Search text in the search variant. */
	query?: string;
	onQueryChange?: (query: string) => void;
	children?: ReactNode;
}

/**
 * An FAQ section from parts: FaqSectionHeader, FaqSectionSearch, FaqSectionList and
 * FaqSectionContact; the columns variant puts the header and FaqSectionTopics in FaqSectionRail.
 */
export function FaqSection({
	items,
	variant = "accordion",
	type = "single",
	value,
	onValueChange,
	category,
	onCategoryChange,
	query,
	onQueryChange,
	className,
	children,
	...props
}: FaqSectionProps) {
	const titleId = useId();
	const styles = faqSection({ variant });
	const categories = faqCategories(items);
	const [openKeys, setOpenKeys] = useControllable<string[]>(
		value,
		items[0] ? [faqKey(items[0])] : [],
		onValueChange,
	);
	const [topic, setTopic] = useControllable(
		category,
		categories[0] ?? "General",
		onCategoryChange,
	);
	const [queryText, setQueryText] = useControllable(query, "", onQueryChange);
	const text = variant === "search" ? queryText : "";

	// A #faq-… fragment opens its answer (and topic) and scrolls to it, on load and on hash change.
	const latest = useRef({ type, openKeys, setOpenKeys, setTopic, items });
	latest.current = { type, openKeys, setOpenKeys, setTopic, items };
	useEffect(() => {
		const follow = () => {
			const { items, type, openKeys, setOpenKeys, setTopic } = latest.current;
			const hit = faqFromHash(items, location.hash);
			if (!hit) return;
			const key = faqKey(hit);
			setTopic(faqCategory(hit));
			setOpenKeys(type === "multiple" ? [...new Set([...openKeys, key])] : [key]);
			requestAnimationFrame(() =>
				document.getElementById(faqAnchor(hit))?.scrollIntoView({ block: "start" }),
			);
		};
		follow();
		window.addEventListener("hashchange", follow);
		return () => window.removeEventListener("hashchange", follow);
	}, []);

	const state: FaqSectionState = {
		items,
		variant,
		type,
		titleId,
		categories,
		open: openKeys,
		setOpen: (next) => setOpenKeys(Array.isArray(next) ? next : next ? [next] : []),
		topic,
		setTopic: (next) => {
			const picked = Array.isArray(next) ? next[0] : next;
			if (picked) setTopic(picked);
		},
		text,
		setText: setQueryText,
		shown: items.filter((item) => faqMatches(item, text)),
		styles,
	};

	return (
		<FaqSectionContext.Provider value={state}>
			<section
				data-slot="faq-section"
				data-variant={variant}
				aria-labelledby={titleId}
				className={cn(styles.root(), className)}
				{...props}
			>
				<div
					className={
						variant === "columns" || variant === "split" ? styles.grid() : styles.stack()
					}
				>
					{children}
				</div>
			</section>
		</FaqSectionContext.Provider>
	);
}

export function FaqSectionHeader({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useFaqSection();
	return (
		<div
			data-slot="faq-section-header"
			className={cn(styles.intro(), className)}
			{...props}
		/>
	);
}

/** The heading that names the section. */
export function FaqSectionTitle({ className, ...props }: ComponentProps<"h2">) {
	const { titleId, styles } = useFaqSection();
	return (
		<h2
			data-slot="faq-section-title"
			id={titleId}
			className={cn(styles.title(), className)}
			{...props}
		/>
	);
}

export function FaqSectionDescription({ className, ...props }: ComponentProps<"p">) {
	const { styles } = useFaqSection();
	return (
		<p
			data-slot="faq-section-description"
			className={cn(styles.description(), className)}
			{...props}
		/>
	);
}

/** The search field and a live result count; filters FaqSectionList as you type. */
export function FaqSectionSearch({
	label = "Search questions",
	className,
}: {
	/** Accessible name; also the placeholder. */
	label?: string;
	className?: string;
}) {
	const { items, text, setText, shown, styles } = useFaqSection();
	return (
		<div data-slot="faq-section-search" className={cn(styles.searchRow(), className)}>
			<SearchInput label={label} value={text} onValueChange={setText} />
			<p className={styles.resultCount()} aria-live="polite">
				{text.trim()
					? `${shown.length} ${shown.length === 1 ? "answer" : "answers"}`
					: `${items.length} questions`}
			</p>
		</div>
	);
}

/** The side column in columns and split: header, contact and, in columns, FaqSectionTopics. */
export function FaqSectionRail({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useFaqSection();
	return (
		<div
			data-slot="faq-section-rail"
			className={cn(styles.rail(), className)}
			{...props}
		/>
	);
}

/** A topic switcher built from each item's `category`, with a count per topic. */
export function FaqSectionTopics({
	label = "Question topics",
	className,
}: {
	label?: string;
	className?: string;
}) {
	const { items, categories, topic, setTopic, styles } = useFaqSection();
	return (
		<ToggleGroup
			data-slot="faq-section-topics"
			variant="segmented"
			orientation="vertical"
			label={label}
			value={topic}
			onValueChange={setTopic}
			className={cn(styles.topics(), className)}
		>
			{categories.map((entry) => (
				<ToggleGroupItem key={entry} value={entry} className={styles.topic()}>
					{entry}
					<span className={styles.count()}>
						{items.filter((item) => faqCategory(item) === entry).length}
					</span>
				</ToggleGroupItem>
			))}
		</ToggleGroup>
	);
}

function Marked({ copy }: { copy: string }) {
	const { text, styles } = useFaqSection();
	return highlightParts(copy, text).map((part, index) =>
		part.match ? (
			// biome-ignore lint/suspicious/noArrayIndexKey: runs of one string never reorder.
			<mark key={index} className={styles.mark()}>
				{part.text}
			</mark>
		) : (
			part.text
		),
	);
}

type LinkLabels = { copyLabel: string; copiedLabel: string };

function Questions({
	entries,
	filtered,
	copyLabel,
	copiedLabel,
}: { entries: FaqItem[]; filtered?: boolean } & LinkLabels) {
	const { type, open, setOpen, text, styles } = useFaqSection();
	const [copied, setCopied] = useState<string | null>(null);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const copy = (item: FaqItem) => {
		const url = new URL(location.href);
		url.hash = faqAnchor(item);
		void navigator.clipboard?.writeText(url.toString()).then(() => {
			setCopied(faqKey(item));
			clearTimeout(timer.current);
			timer.current = setTimeout(() => setCopied(null), 1600);
		});
	};
	return (
		<Accordion
			type={type}
			value={type === "multiple" ? open : (open[0] ?? "")}
			onValueChange={setOpen}
			className={styles.list()}
		>
			{entries.map((item) => {
				const key = faqKey(item);
				const hint = faqHint(item, text, open.includes(key));
				const gone = Boolean(filtered) && !faqMatches(item, text);
				return (
					<AccordionItem
						key={key}
						id={faqAnchor(item)}
						value={key}
						data-hidden={gone}
						inert={gone}
						className={styles.row()}
					>
						<div className={styles.rowInner()}>
							<AccordionTrigger className={styles.trigger()}>
								<span className="min-w-0">
									<Marked copy={item.question} />
								</span>
							</AccordionTrigger>
							{hint ? (
								<p className={styles.hint()}>
									<Marked copy={hint} />
								</p>
							) : null}
							<AccordionContent className={styles.answer()}>
								<Marked copy={item.answer} />
								<span className={styles.answerFoot()}>
									<Button size="xs" variant="ghost" onClick={() => copy(item)}>
										<svg
											aria-hidden="true"
											viewBox="0 0 16 16"
											fill="none"
											stroke="currentColor"
											strokeWidth="1.5"
											strokeLinecap="round"
											strokeLinejoin="round"
										>
											{copied === key ? (
												<path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
											) : (
												<path d="M6.5 9.5a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2l-.7.7M9.5 6.5a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2l.7-.7" />
											)}
										</svg>
										{copied === key ? copiedLabel : copyLabel}
									</Button>
								</span>
							</AccordionContent>
						</div>
					</AccordionItem>
				);
			})}
		</Accordion>
	);
}

/** The questions; one list per topic in the columns variant, filtered rows folded away in search. */
export function FaqSectionList({
	copyLabel = "Copy link",
	copiedLabel = "Link copied",
	className,
}: Partial<LinkLabels> & { className?: string }) {
	const { items, variant, categories, topic, styles } = useFaqSection();
	const labels = { copyLabel, copiedLabel };
	if (variant !== "columns")
		return (
			<div data-slot="faq-section-list" className={className}>
				<Questions entries={items} filtered {...labels} />
			</div>
		);
	return (
		<div data-slot="faq-section-list" className={cn(styles.stage(), className)}>
			{categories.map((entry) => (
				<div
					key={entry}
					data-active={entry === topic}
					inert={entry !== topic}
					className={styles.panel()}
				>
					<div className={styles.panelInner()}>
						<Questions
							entries={items.filter((item) => faqCategory(item) === entry)}
							{...labels}
						/>
					</div>
				</div>
			))}
		</div>
	);
}

/** Shown when a search matches nothing, with a button that clears it. */
export function FaqSectionEmpty({ className }: { className?: string }) {
	const { variant, text, setText, shown, styles } = useFaqSection();
	if (variant !== "search" || !text.trim() || shown.length > 0) return null;
	return (
		<div data-slot="faq-section-empty" className={cn(styles.empty(), className)}>
			<p>No answers mention "{text.trim()}".</p>
			<Button size="sm" variant="outline" onClick={() => setText("")}>
				Clear search
			</Button>
		</div>
	);
}

export interface FaqSectionContactProps {
	/** A link when set, otherwise a button. */
	href?: string;
	onClick?: () => void;
	/** A second line under the label. */
	description?: ReactNode;
	className?: string;
	children?: ReactNode;
}

/** A way to reach a person when the answer is not listed. */
export function FaqSectionContact({
	href,
	onClick,
	description,
	className,
	children,
}: FaqSectionContactProps) {
	const { styles } = useFaqSection();
	const inner = (
		<>
			<span className={styles.contactText()}>
				<span className={styles.contactLabel()}>{children}</span>
				{description ? (
					<span className={styles.contactDescription()}>{description}</span>
				) : null}
			</span>
			<svg
				aria-hidden="true"
				viewBox="0 0 16 16"
				fill="none"
				className={styles.contactArrow()}
			>
				<path
					d="M3 8h10M9 4l4 4-4 4"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</>
	);
	return href ? (
		<a
			data-slot="faq-section-contact"
			href={href}
			onClick={onClick}
			className={cn(styles.contact(), className)}
		>
			{inner}
		</a>
	) : (
		<button
			data-slot="faq-section-contact"
			type="button"
			onClick={onClick}
			className={cn(styles.contact(), className)}
		>
			{inner}
		</button>
	);
}
