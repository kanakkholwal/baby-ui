"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { Command as CommandPrimitive } from "cmdk";
import {
	type ComponentProps,
	createContext,
	type KeyboardEvent,
	type PointerEvent,
	type ReactNode,
	type RefObject,
	useContext,
	useEffect,
	useId,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { Badge } from "../../badge/react/badge";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import { Popover, PopoverContent, PopoverTrigger } from "../../popover/react/popover";
import { Slider } from "../../slider/react/slider";
import {
	itemVisible,
	levelIndex,
	type ModelSelectorEffortLevel,
	TYPEAHEAD_MS,
	typeaheadMatch,
} from "../selector";
import {
	type ModelSelectorEffortVariant,
	type ModelSelectorVariant,
	modelSelector,
	modelSelectorEffort,
} from "../variants";

export type {
	ModelSelectorEffortLevel,
	ModelSelectorEffortVariant,
	ModelSelectorVariant,
};

const CHEVRON_DOWN = "m6 9 6 6 6-6";
const CHEVRON_RIGHT = "m9 6 6 6-6 6";
const CHECK = "M5 12.5 10 17l9-10";
const SEARCH = "m20 20-3.5-3.5M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z";
const WARNING =
	"M12 9v4m0 3.5h.01M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z";

function Icon({ d, className }: { d: string; className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
			className={className}
		>
			<path d={d} />
		</svg>
	);
}

type ModelSelectorState = {
	value: string;
	select: (value: string) => void;
	provider: string | undefined;
	setProvider: (provider: string) => void;
	query: string;
	setQuery: (query: string) => void;
	sub: string | null;
	setSub: (sub: string | null) => void;
	variant: ModelSelectorVariant;
	styles: ReturnType<typeof modelSelector>;
	root: RefObject<HTMLDivElement | null>;
	rail: RefObject<HTMLDivElement | null>;
	search: RefObject<HTMLInputElement | null>;
};

const ModelSelectorContext = createContext<ModelSelectorState | null>(null);

function useModelSelector(part: string): ModelSelectorState {
	const context = useContext(ModelSelectorContext);
	if (!context) throw new Error(`${part} must be inside ModelSelector`);
	return context;
}

// Letters typed on a list jump to the next row whose name starts with them.
function useTypeahead(setHighlight: (value: string) => void) {
	const buffer = useRef("");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	return (event: KeyboardEvent<HTMLDivElement>) => {
		const target = event.target;
		// Space stays with the list (it selects); only printable letters build the prefix.
		if (
			event.key.length !== 1 ||
			event.key === " " ||
			event.ctrlKey ||
			event.metaKey ||
			event.altKey
		)
			return;
		if (target instanceof HTMLInputElement) return;
		const rows = Array.from(
			event.currentTarget.querySelectorAll<HTMLElement>(
				'[cmdk-item]:not([aria-disabled="true"])',
			),
		);
		clearTimeout(timer.current);
		buffer.current += event.key;
		timer.current = setTimeout(() => (buffer.current = ""), TYPEAHEAD_MS);
		const current = rows.findIndex((row) => row.getAttribute("aria-selected") === "true");
		const labels = rows.map(
			(row) =>
				row.querySelector("[data-slot=model-selector-item-name]")?.textContent ??
				row.dataset.label ??
				row.textContent ??
				"",
		);
		// A longer prefix may still match the current row, so search from just before it.
		const from = buffer.current.length > 1 ? current - 1 : current;
		const match = typeaheadMatch(labels, buffer.current, from < -1 ? -1 : from);
		const value = rows[match]?.dataset.value;
		if (value) {
			event.preventDefault();
			setHighlight(value);
		}
	};
}

export interface ModelSelectorProps<T extends string = string> {
	value?: T;
	defaultValue?: T;
	onValueChange?(value: T): void;
	/** The provider tab on show; defaults to the chosen model's provider. */
	provider?: string;
	defaultProvider?: string;
	onProviderChange?(provider: string): void;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?(open: boolean): void;
	/** Close once a model is picked; keep it open to adjust effort after. */
	closeOnSelect?: boolean;
	variant?: ModelSelectorVariant;
	children?: ReactNode;
}

/** Picks a model, optionally by provider, with effort beside it. Typed by your own model ids. */
export function ModelSelector<T extends string = string>(props: ModelSelectorProps<T>) {
	// Widening is sound here: items only ever hand back ids the caller mapped from its own list.
	const widened: ModelSelectorProps = props;
	const {
		value,
		defaultValue = "",
		onValueChange,
		provider: providerProp,
		defaultProvider,
		onProviderChange,
		open: openProp,
		defaultOpen = false,
		onOpenChange,
		closeOnSelect = true,
		variant = "plain",
		children,
	} = widened;
	const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
	const [provider, setProvider] = useControllable<string | undefined, []>(
		providerProp,
		defaultProvider,
		(next) => next !== undefined && onProviderChange?.(next),
	);
	const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
	const [query, setQuery] = useState("");
	const [sub, setSub] = useState<string | null>(null);
	const root = useRef<HTMLDivElement>(null);
	const rail = useRef<HTMLDivElement>(null);
	const search = useRef<HTMLInputElement>(null);
	const state: ModelSelectorState = {
		value: current,
		select: (next) => {
			setCurrent(next);
			if (closeOnSelect) setOpen(false);
		},
		provider,
		setProvider: (next) => setProvider(next),
		query,
		setQuery,
		sub,
		setSub,
		variant,
		styles: modelSelector({ variant }),
		root,
		rail,
		search,
	};
	return (
		<ModelSelectorContext.Provider value={state}>
			<Popover
				open={open}
				onOpenChange={(next) => {
					setOpen(next);
					if (!next) {
						setQuery("");
						setSub(null);
					}
				}}
			>
				{children}
			</Popover>
		</ModelSelectorContext.Provider>
	);
}

export function ModelSelectorTrigger({
	className,
	children,
	...props
}: ComponentProps<typeof PopoverTrigger>) {
	const { styles } = useModelSelector("ModelSelectorTrigger");
	return (
		<PopoverTrigger
			data-slot="model-selector-trigger"
			className={cn(styles.trigger(), className)}
			{...props}
		>
			<span className={styles.triggerLabel()}>{children}</span>
			<Icon d={CHEVRON_DOWN} />
		</PopoverTrigger>
	);
}

export interface ModelSelectorContentProps
	extends Omit<ComponentProps<typeof PopoverContent>, "children"> {
	/** Names the list for assistive tech. */
	label?: string;
	children?: ReactNode;
}

/** The panel. Add ModelSelectorProviders for the two-pane layout with a provider rail. */
export function ModelSelectorContent({
	className,
	label = "Models",
	side = "bottom",
	align = "start",
	sideOffset = 6,
	children,
	...props
}: ModelSelectorContentProps) {
	const ctx = useModelSelector("ModelSelectorContent");
	const [highlight, setHighlight] = useState(ctx.value);
	const typeahead = useTypeahead(setHighlight);
	// The chosen model starts highlighted and in view.
	useLayoutEffect(() => {
		ctx.root.current
			?.querySelector("[cmdk-item][data-checked]")
			?.scrollIntoView({ block: "nearest" });
	}, [ctx.root]);
	// A new tab or search starts at its first row; opening keeps the chosen model.
	const shown = useRef({ provider: ctx.provider, query: ctx.query });
	useEffect(() => {
		const was = shown.current;
		shown.current = { provider: ctx.provider, query: ctx.query };
		// The first tab is set from the chosen model on open, which is not a move.
		if (
			was.query === ctx.query &&
			(was.provider === ctx.provider || was.provider === undefined)
		)
			return;
		const first = ctx.root.current?.querySelector<HTMLElement>(
			'[cmdk-item]:not([aria-disabled="true"])',
		);
		if (first?.dataset.value) setHighlight(first.dataset.value);
	}, [ctx.provider, ctx.query, ctx.root]);
	return (
		<PopoverContent
			data-slot="model-selector-content"
			side={side}
			align={align}
			sideOffset={sideOffset}
			initialFocus={() => ctx.search.current ?? ctx.root.current}
			className={cn(ctx.styles.content(), className)}
			{...props}
		>
			<CommandPrimitive
				ref={ctx.root}
				label={label}
				value={highlight}
				onValueChange={setHighlight}
				loop
				className={ctx.styles.body()}
				onKeyDown={(event) => {
					// React bubbles keys out of portalled side panels; theirs are already handled.
					const inside =
						event.target instanceof Node && event.currentTarget.contains(event.target);
					if (event.defaultPrevented || !inside) return;
					typeahead(event);
					const input = event.target instanceof HTMLInputElement ? event.target : null;
					// Items never take focus, so the root opens a side panel and crosses to the rail.
					if (event.key === "ArrowRight" && !input?.value) {
						const row = ctx.root.current?.querySelector<HTMLElement>(
							'[cmdk-item][aria-selected="true"][aria-haspopup]',
						);
						if (row) {
							event.preventDefault();
							row.click();
						}
					}
					if (event.key !== "ArrowLeft" || !ctx.rail.current) return;
					if (input && (input.selectionStart ?? 0) > 0) return;
					event.preventDefault();
					ctx.rail.current.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
				}}
			>
				{children}
			</CommandPrimitive>
		</PopoverContent>
	);
}

/** The provider rail: a vertical tab list as tall as the list beside it, scrolling on its own. */
export function ModelSelectorProviders({
	className,
	label = "Providers",
	children,
}: {
	className?: string;
	label?: string;
	children?: ReactNode;
}) {
	const ctx = useModelSelector("ModelSelectorProviders");
	return (
		<TabsPrimitive.Root
			value={ctx.provider ?? null}
			onValueChange={(next) => typeof next === "string" && ctx.setProvider(next)}
			orientation="vertical"
			className="contents"
		>
			<TabsPrimitive.List
				ref={ctx.rail}
				data-slot="model-selector-providers"
				aria-label={label}
				activateOnFocus
				loopFocus
				className={cn(ctx.styles.rail(), className)}
				onKeyDown={(event) => {
					// The list owns the arrows past here; the rail keeps its own.
					if (event.key === "ArrowRight") {
						event.preventDefault();
						(ctx.search.current ?? ctx.root.current)?.focus();
					}
					if (
						event.key.startsWith("Arrow") ||
						event.key === "Home" ||
						event.key === "End"
					)
						event.stopPropagation();
				}}
			>
				{children}
			</TabsPrimitive.List>
		</TabsPrimitive.Root>
	);
}

export function ModelSelectorProvider({
	value,
	label,
	className,
	children,
}: {
	value: string;
	/** The provider's name, read out and shown on hover; the rail shows only the icon. */
	label: string;
	className?: string;
	children?: ReactNode;
}) {
	const { styles } = useModelSelector("ModelSelectorProvider");
	return (
		<TabsPrimitive.Tab
			value={value}
			aria-label={label}
			title={label}
			data-slot="model-selector-provider"
			className={cn(styles.railItem(), className)}
		>
			{children}
		</TabsPrimitive.Tab>
	);
}

/** The list column: header and list. In `framed` it is the raised body beside the rail. */
export function ModelSelectorPane({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useModelSelector("ModelSelectorPane");
	return (
		<div
			data-slot="model-selector-pane"
			className={cn(styles.pane(), className)}
			{...props}
		/>
	);
}

export function ModelSelectorHeader({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useModelSelector("ModelSelectorHeader");
	return (
		<div
			data-slot="model-selector-header"
			className={cn(styles.header(), className)}
			{...props}
		/>
	);
}

export function ModelSelectorLabel({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useModelSelector("ModelSelectorLabel");
	return (
		<div
			data-slot="model-selector-label"
			className={cn(styles.label(), className)}
			{...props}
		/>
	);
}

/** Quick search: filters by name and description, across every provider while it has text. */
export function ModelSelectorSearch({
	placeholder = "Quick search",
	className,
}: {
	placeholder?: string;
	className?: string;
}) {
	const ctx = useModelSelector("ModelSelectorSearch");
	return (
		<span
			data-slot="model-selector-search"
			className={cn(ctx.styles.search(), className)}
		>
			<CommandPrimitive.Input
				ref={ctx.search}
				value={ctx.query}
				onValueChange={ctx.setQuery}
				placeholder={placeholder}
				aria-label={placeholder}
				className={ctx.styles.searchInput()}
			/>
			<Icon d={SEARCH} className="text-muted-foreground" />
		</span>
	);
}

export function ModelSelectorList({
	className,
	label = "Models",
	...props
}: ComponentProps<typeof CommandPrimitive.List>) {
	const { styles } = useModelSelector("ModelSelectorList");
	return (
		<CommandPrimitive.List
			data-slot="model-selector-list"
			label={label}
			className={cn(styles.list(), className)}
			{...props}
		/>
	);
}

export function ModelSelectorGroup({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.Group>) {
	const { styles } = useModelSelector("ModelSelectorGroup");
	return (
		<CommandPrimitive.Group
			data-slot="model-selector-group"
			className={cn(styles.group(), className)}
			{...props}
		/>
	);
}

export function ModelSelectorEmpty({
	className,
	children = "No models match.",
	...props
}: ComponentProps<typeof CommandPrimitive.Empty>) {
	const { styles } = useModelSelector("ModelSelectorEmpty");
	return (
		<CommandPrimitive.Empty
			data-slot="model-selector-empty"
			className={cn(styles.empty(), className)}
			{...props}
		>
			{children}
		</CommandPrimitive.Empty>
	);
}

export function ModelSelectorSeparator({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.Separator>) {
	const { styles } = useModelSelector("ModelSelectorSeparator");
	return (
		<CommandPrimitive.Separator
			data-slot="model-selector-separator"
			className={cn(styles.separator(), className)}
			{...props}
		/>
	);
}

export interface ModelSelectorItemProps
	extends Omit<
		ComponentProps<typeof CommandPrimitive.Item>,
		"value" | "onSelect" | "keywords"
	> {
	value: string;
	/** The rail tab this model sits under; leave out in the single list. */
	provider?: string;
	/** Words search matches besides the id, e.g. the name and description. */
	keywords?: string[];
}

/** A model row: compose ItemIcon, ItemText (ItemName, ItemDescription) and, on the chosen model,
 * an effort pill. The check or radio is added at the end. */
export function ModelSelectorItem({
	value,
	provider,
	keywords,
	className,
	children,
	...props
}: ModelSelectorItemProps) {
	const ctx = useModelSelector("ModelSelectorItem");
	const checked = value === ctx.value;
	// Open on the chosen model's tab, before paint.
	useLayoutEffect(() => {
		if (checked && provider && ctx.provider === undefined) ctx.setProvider(provider);
	});
	if (!itemVisible(provider, ctx.provider, ctx.query)) return null;
	return (
		<CommandPrimitive.Item
			value={value}
			keywords={keywords}
			data-slot="model-selector-item"
			data-checked={checked ? "" : undefined}
			aria-checked={checked}
			onSelect={() => ctx.select(value)}
			onPointerEnter={() => ctx.sub && ctx.setSub(null)}
			className={cn(ctx.styles.item(), "group/item", className)}
			{...props}
		>
			{children}
			<Icon d={CHECK} className={ctx.styles.check()} />
			<span aria-hidden className={ctx.styles.radio()} />
		</CommandPrimitive.Item>
	);
}

/** A mark before the name, e.g. the provider logo. */
export function ModelSelectorItemIcon({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useModelSelector("ModelSelectorItemIcon");
	return (
		<span
			data-slot="model-selector-item-icon"
			className={cn(styles.itemIcon(), className)}
			{...props}
		/>
	);
}

export function ModelSelectorItemText({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useModelSelector("ModelSelectorItemText");
	return (
		<span
			data-slot="model-selector-item-text"
			className={cn(styles.itemText(), className)}
			{...props}
		/>
	);
}

/** The model's name; typing its first letters jumps here. A badge can follow it inside. */
export function ModelSelectorItemName({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useModelSelector("ModelSelectorItemName");
	return (
		<span
			data-slot="model-selector-item-name"
			className={cn(styles.itemName(), className)}
			{...props}
		/>
	);
}

export function ModelSelectorItemDescription({
	className,
	...props
}: ComponentProps<"span">) {
	const { styles } = useModelSelector("ModelSelectorItemDescription");
	return (
		<span
			data-slot="model-selector-item-description"
			className={cn(styles.itemDescription(), className)}
			{...props}
		/>
	);
}

// A row that opens a panel beside the list: on click, Enter, ArrowRight or a short hover.
function useSubRow(id: string) {
	const ctx = useModelSelector("ModelSelector submenu");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const open = ctx.sub === id;
	return {
		open,
		setOpen: (next: boolean) => ctx.setSub(next ? id : null),
		rowProps: {
			"aria-haspopup": "dialog" as const,
			"aria-expanded": open,
			onSelect: () => ctx.setSub(open ? null : id),
			// Hover preview is for mice; a tap already toggles through onSelect.
			onPointerEnter: (event: PointerEvent<HTMLDivElement>) => {
				if (event.pointerType !== "mouse") return;
				clearTimeout(timer.current);
				timer.current = setTimeout(() => ctx.setSub(id), 120);
			},
			onPointerLeave: () => clearTimeout(timer.current),
		},
	};
}

/** The panel beside the list that Effort and More open; ArrowLeft or Escape returns to the list. */
export function ModelSelectorSub({
	open,
	onOpenChange,
	anchor,
	label,
	className,
	children,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	anchor: RefObject<HTMLDivElement | null>;
	label: string;
	className?: string;
	children: ReactNode;
}) {
	const ctx = useModelSelector("ModelSelector submenu");
	const list = useRef<HTMLDivElement>(null);
	const [highlight, setHighlight] = useState("");
	const typeahead = useTypeahead(setHighlight);
	return (
		<Popover open={open} onOpenChange={onOpenChange}>
			<PopoverContent
				anchor={anchor}
				side="right"
				align="start"
				sideOffset={8}
				alignOffset={-4}
				initialFocus={list}
				finalFocus={() => ctx.search.current ?? ctx.root.current}
				className={className}
				// React bubbles through portals: keep this panel's keys from the list behind it.
				onKeyDown={(event) => event.key !== "Escape" && event.stopPropagation()}
			>
				<CommandPrimitive
					ref={list}
					label={label}
					value={highlight}
					onValueChange={setHighlight}
					loop
					className="outline-none"
					onKeyDown={(event) => {
						typeahead(event);
						if (event.key === "ArrowLeft") {
							event.preventDefault();
							onOpenChange(false);
						}
					}}
				>
					{children}
				</CommandPrimitive>
			</PopoverContent>
		</Popover>
	);
}

export interface ModelSelectorEffortProps<T extends string = string> {
	levels: readonly ModelSelectorEffortLevel<T>[];
	value?: T;
	defaultValue?: T;
	onValueChange?(value: T): void;
	/** `list` is a row in the single list; `slider` a pill inside the chosen ModelSelectorItem. */
	variant?: ModelSelectorEffortVariant;
	label?: string;
	/** A line above the levels in the list panel. */
	description?: string;
	lowLabel?: string;
	highLabel?: string;
	className?: string;
}

/** How hard the chosen model thinks, as named levels or a notched track. */
export function ModelSelectorEffort<T extends string = string>(
	props: ModelSelectorEffortProps<T>,
) {
	const widened: ModelSelectorEffortProps = props;
	const {
		levels,
		value,
		defaultValue = levels[0]?.value ?? "",
		onValueChange,
		variant = "list",
		label = "Effort",
		description,
		lowLabel = "Faster",
		highLabel = "Smarter",
		className,
	} = widened;
	const ctx = useModelSelector("ModelSelectorEffort");
	const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
	const id = useId();
	const sub = useSubRow(id);
	const row = useRef<HTMLDivElement>(null);
	const styles = modelSelectorEffort({ variant });
	const chosen = levels[levelIndex(levels, current)];

	if (variant === "slider") {
		const index = levelIndex(levels, current);
		return (
			<Popover>
				<PopoverTrigger
					data-slot="model-selector-effort"
					data-variant="slider"
					aria-label={`${label}: ${chosen?.label ?? ""}`}
					className={cn(styles.trigger(), className)}
					onClick={(event) => event.stopPropagation()}
					onPointerDown={(event) => event.stopPropagation()}
					onKeyDown={(event) => event.key !== "Escape" && event.stopPropagation()}
				>
					{chosen?.label}
					<Icon d={CHEVRON_DOWN} />
				</PopoverTrigger>
				<PopoverContent
					side="bottom"
					align="end"
					sideOffset={6}
					className={styles.panel()}
					// React bubbles through portals; a click or key here must not pick the row behind.
					// Pointer events pass: the slider drags through document listeners.
					onClick={(event) => event.stopPropagation()}
					onKeyDown={(event) => event.key !== "Escape" && event.stopPropagation()}
				>
					<div className={styles.header()}>
						<span>{label}</span>
						<span className={styles.value()}>{chosen?.label}</span>
					</div>
					<div className={styles.ends()}>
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
							max={Math.max(0, levels.length - 1)}
							step={1}
							value={index}
							onValueChange={(next) => {
								const at = Array.isArray(next) ? (next[0] ?? 0) : next;
								const level = levels[at];
								if (level) setCurrent(level.value);
							}}
							className={styles.track()}
						/>
						<span aria-hidden className={styles.notches()}>
							{levels.map((level) => (
								<span key={level.value} className={styles.notch()} />
							))}
						</span>
					</div>
				</PopoverContent>
			</Popover>
		);
	}

	return (
		<>
			<CommandPrimitive.Item
				ref={row}
				value={`effort:${id}`}
				keywords={[label]}
				data-slot="model-selector-effort"
				data-variant="list"
				className={cn(ctx.styles.item(), className)}
				{...sub.rowProps}
			>
				<span className="flex-1">{label}</span>
				<span className={ctx.styles.subValue()}>{chosen?.label}</span>
				<Icon d={CHEVRON_RIGHT} className={ctx.styles.subChevron()} />
			</CommandPrimitive.Item>
			<ModelSelectorSub
				open={sub.open}
				onOpenChange={sub.setOpen}
				anchor={row}
				label={label}
				className={styles.panel()}
			>
				{description && <p className={ctx.styles.effortNote()}>{description}</p>}
				<CommandPrimitive.List label={label}>
					{levels.map((level) => (
						<CommandPrimitive.Item
							key={level.value}
							value={level.value}
							data-label={level.label}
							data-checked={level.value === current ? "" : undefined}
							aria-checked={level.value === current}
							onSelect={() => {
								setCurrent(level.value);
								sub.setOpen(false);
							}}
							className={cn(ctx.styles.item(), "group/item")}
						>
							<span className={ctx.styles.itemName()}>
								<span>{level.label}</span>
								{level.badge && (
									<Badge
										size="sm"
										variant={level.tone === "warning" ? "warning" : "secondary"}
									>
										{level.tone === "warning" && <Icon d={WARNING} />}
										{level.badge}
									</Badge>
								)}
							</span>
							<Icon d={CHECK} className={cn(ctx.styles.check(), "ml-auto")} />
						</CommandPrimitive.Item>
					))}
				</CommandPrimitive.List>
			</ModelSelectorSub>
		</>
	);
}

/** A row that opens more models beside the list; its children are ModelSelectorItems. */
export function ModelSelectorMore({
	label = "More models",
	className,
	children,
}: {
	label?: string;
	className?: string;
	children?: ReactNode;
}) {
	const ctx = useModelSelector("ModelSelectorMore");
	const id = useId();
	const sub = useSubRow(id);
	const row = useRef<HTMLDivElement>(null);
	return (
		<>
			<CommandPrimitive.Item
				ref={row}
				value={`more:${id}`}
				keywords={[label]}
				data-slot="model-selector-more"
				className={cn(ctx.styles.item(), className)}
				{...sub.rowProps}
			>
				<span className="flex-1">{label}</span>
				<Icon d={CHEVRON_RIGHT} className={ctx.styles.subChevron()} />
			</CommandPrimitive.Item>
			<ModelSelectorSub
				open={sub.open}
				onOpenChange={sub.setOpen}
				anchor={row}
				label={label}
				className={ctx.styles.sub()}
			>
				<CommandPrimitive.List label={label} className={ctx.styles.list()}>
					{children}
				</CommandPrimitive.List>
			</ModelSelectorSub>
		</>
	);
}
