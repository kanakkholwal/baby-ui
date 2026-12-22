"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import {
	type ComponentProps,
	type CSSProperties,
	createContext,
	type ReactNode,
	useContext,
} from "react";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "../../hover-card/react/hover-card";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import { Spinner } from "../../spinner/react/spinner";
import {
	type ToolChipsLineTone,
	type ToolChipsSize,
	type ToolChipsStepStatus,
	type ToolChipsVariant,
	type ToolDiffLine,
	toolChips,
} from "../variants";

export type {
	ToolChipsLineTone,
	ToolChipsSize,
	ToolChipsStepStatus,
	ToolChipsVariant,
	ToolDiffLine,
};

type ToolChipsState = {
	styles: ReturnType<typeof toolChips>;
	value: string[];
	setValue: (value: string[]) => void;
};
const ToolChipsContext = createContext<ToolChipsState | null>(null);
const StepContext = createContext<{ status: ToolChipsStepStatus }>({ status: "done" });

function useToolChips(part: string) {
	const state = useContext(ToolChipsContext);
	if (!state) throw new Error(`${part} must be rendered inside ToolChips.`);
	return state;
}

/** Staggers a part's entrance by its position; pass the row's index. */
const indexStyle = (index: number | undefined, style?: CSSProperties) =>
	index === undefined ? style : ({ ...style, "--tool-index": index } as CSSProperties);

export interface ToolChipsProps extends Omit<ComponentProps<"div">, "defaultValue"> {
	/** `framed` holds the steps in a card rim; `plain` sits in the thread. */
	variant?: ToolChipsVariant;
	size?: ToolChipsSize;
	/** Whether the run is expanded. */
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Expanded step values; several can be open at once. */
	value?: string[];
	defaultValue?: string[];
	onValueChange?: (value: string[]) => void;
}

/**
 * An agent run: ToolChipsHeader, then ToolChipsBody of ToolChipsSteps and ToolChipsDiffs.
 * Each ToolChipsStep carries its own `status`, so a live run just updates its steps.
 */
export function ToolChips({
	variant = "framed",
	size = "default",
	open,
	defaultOpen = true,
	onOpenChange,
	value: valueProp,
	defaultValue = [],
	onValueChange,
	className,
	children,
	...props
}: ToolChipsProps) {
	const styles = toolChips({ variant, size });
	const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
	return (
		<ToolChipsContext.Provider value={{ styles, value, setValue }}>
			<CollapsiblePrimitive.Root
				open={open}
				defaultOpen={defaultOpen}
				onOpenChange={(next) => onOpenChange?.(next)}
				data-slot="tool-chips"
				data-variant={variant}
				className={cn(styles.root(), className)}
				{...props}
			>
				{children}
			</CollapsiblePrimitive.Root>
		</ToolChipsContext.Provider>
	);
}

export interface ToolChipsHeaderProps extends ComponentProps<"button"> {
	/** `running` spins beside the label while any step is still working. */
	status?: ToolChipsStepStatus;
}

/** Folds the whole run; the label is yours, e.g. "Ran 3 tools". */
export function ToolChipsHeader({
	status,
	className,
	children,
	...props
}: ToolChipsHeaderProps) {
	const { styles } = useToolChips("ToolChipsHeader");
	return (
		<CollapsiblePrimitive.Trigger
			data-slot="tool-chips-header"
			className={cn(styles.header(), className)}
			{...props}
		>
			<svg
				viewBox="0 0 16 16"
				fill="none"
				aria-hidden="true"
				className={styles.chevron()}
			>
				<path
					d="m4 6 4 4 4-4"
					stroke="currentColor"
					strokeWidth="1.6"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
			<span
				className={cn(
					styles.headerLabel(),
					status === "running" && styles.labelRunning(),
				)}
			>
				{children}
			</span>
			{/* Only working or failed runs earn a glyph; a finished run reads from its label. */}
			{status && status !== "done" ? (
				<span className={styles.mark()}>
					<ToolChipsStatus status={status} />
				</span>
			) : null}
		</CollapsiblePrimitive.Trigger>
	);
}

/** The folding body: ToolChipsSteps, then ToolChipsDiffs. */
export function ToolChipsBody({ className, children, ...props }: ComponentProps<"div">) {
	const { styles } = useToolChips("ToolChipsBody");
	return (
		<CollapsiblePrimitive.Panel
			keepMounted
			hidden={false}
			data-slot="tool-chips-body"
			className={styles.panel()}
			render={(renderProps, state) => <div {...renderProps} inert={!state.open} />}
		>
			<div className={styles.panelInner()}>
				<div className={cn(styles.body(), className)} {...props}>
					{children}
				</div>
			</div>
		</CollapsiblePrimitive.Panel>
	);
}

/** The tool calls; arrow keys move between rows and each one expands on its own. */
export function ToolChipsSteps({
	className,
	...props
}: Omit<ComponentProps<"div">, "defaultValue" | "onChange">) {
	const { styles, value, setValue } = useToolChips("ToolChipsSteps");
	return (
		<AccordionPrimitive.Root
			multiple
			value={value}
			onValueChange={(next) => setValue(next.map(String))}
			data-slot="tool-chips-steps"
			className={cn(styles.steps(), className)}
			{...props}
		/>
	);
}

export interface ToolChipsStepProps extends ComponentProps<"div"> {
	/** Stable id for the step's open state. */
	value: string;
	status?: ToolChipsStepStatus;
	/** Position in the run, for the 30ms entrance stagger. */
	index?: number;
}

export function ToolChipsStep({
	value,
	status = "done",
	index,
	className,
	style,
	...props
}: ToolChipsStepProps) {
	const { styles } = useToolChips("ToolChipsStep");
	return (
		<StepContext.Provider value={{ status }}>
			<AccordionPrimitive.Item
				value={value}
				data-slot="tool-chips-step"
				data-status={status}
				className={cn(styles.step(), className)}
				style={indexStyle(index, style)}
				{...props}
			/>
		</StepContext.Provider>
	);
}

/** The status glyph on its own: a spinner, a drawn check, or a cross; `icon` replaces the check. */
export function ToolChipsStatus({
	status,
	icon,
}: {
	status: ToolChipsStepStatus;
	icon?: ReactNode;
}) {
	if (status === "running") return <Spinner size="sm" label="Running" />;
	if (status === "error")
		return (
			<svg
				role="img"
				viewBox="0 0 16 16"
				fill="none"
				aria-label="Failed"
				className="text-destructive-strong"
			>
				<path
					d="m5 5 6 6M11 5l-6 6"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
			</svg>
		);
	if (icon) return icon;
	return (
		<svg
			role="img"
			viewBox="0 0 16 16"
			fill="none"
			aria-label="Done"
			className="text-success-strong"
		>
			<path
				pathLength={1}
				d="m3.5 8.5 3 3 6-7"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
				className="tool-chips-check"
			/>
		</svg>
	);
}

export interface ToolChipsStepTriggerProps extends ComponentProps<"button"> {
	/** The tool's own icon, shown once the step is done in place of the check. */
	icon?: ReactNode;
}

/** The row: status mark, then ToolChipsStepLabel and ToolChipsStepChip. */
export function ToolChipsStepTrigger({
	icon,
	className,
	children,
	...props
}: ToolChipsStepTriggerProps) {
	const { styles } = useToolChips("ToolChipsStepTrigger");
	const { status } = useContext(StepContext);
	return (
		<AccordionPrimitive.Header render={<div />}>
			<AccordionPrimitive.Trigger
				data-slot="tool-chips-step-trigger"
				className={cn(styles.stepTrigger(), className)}
				{...props}
			>
				<span className={styles.mark()}>
					<ToolChipsStatus status={status} icon={icon} />
				</span>
				{children}
				<svg
					viewBox="0 0 16 16"
					fill="none"
					aria-hidden="true"
					className={styles.stepChevron()}
				>
					<path
						d="m6 4 4 4-4 4"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</AccordionPrimitive.Trigger>
		</AccordionPrimitive.Header>
	);
}

export function ToolChipsStepLabel({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useToolChips("ToolChipsStepLabel");
	const { status } = useContext(StepContext);
	return (
		<span
			data-slot="tool-chips-step-label"
			className={cn(
				styles.label(),
				status === "running" && styles.labelRunning(),
				className,
			)}
			{...props}
		/>
	);
}

/** What the call touched: a file, a command, a query. */
export function ToolChipsStepChip({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useToolChips("ToolChipsStepChip");
	return (
		<span
			data-slot="tool-chips-step-chip"
			className={cn(styles.chip(), className)}
			{...props}
		/>
	);
}

/** What the tool did, as ToolChipsStepLine items under a hairline guide. */
export function ToolChipsStepDetail({
	className,
	children,
	...props
}: ComponentProps<"div">) {
	const { styles } = useToolChips("ToolChipsStepDetail");
	return (
		<AccordionPrimitive.Panel
			keepMounted
			hidden={false}
			data-slot="tool-chips-step-detail"
			className={styles.stepPanel()}
			render={(renderProps, state) => <div {...renderProps} inert={!state.open} />}
		>
			<div className="min-h-0 overflow-hidden">
				<div className={cn(styles.detail(), className)} {...props}>
					{children}
				</div>
			</div>
		</AccordionPrimitive.Panel>
	);
}

export interface ToolChipsStepLineProps extends ComponentProps<"span"> {
	tone?: ToolChipsLineTone;
}

export function ToolChipsStepLine({
	tone = "ctx",
	className,
	...props
}: ToolChipsStepLineProps) {
	const { styles } = useToolChips("ToolChipsStepLine");
	return (
		<span
			data-slot="tool-chips-step-line"
			data-tone={tone}
			className={cn(styles.line(), className)}
			{...props}
		/>
	);
}

/** The files the run changed: ToolChipsDiff chips, then an optional ToolChipsMore. */
export function ToolChipsDiffs({ className, ...props }: ComponentProps<"div">) {
	const { styles } = useToolChips("ToolChipsDiffs");
	return (
		<div
			data-slot="tool-chips-diffs"
			className={cn(styles.diffs(), className)}
			{...props}
		/>
	);
}

export interface ToolChipsDiffProps {
	file: string;
	added: number;
	removed?: number;
	/** The hunk to preview on hover or focus; without it the chip is static. */
	lines?: ToolDiffLine[];
	/** Accessible name for the preview trigger. */
	label?: string;
	/** Position in the run, for the 30ms entrance stagger. */
	index?: number;
	className?: string;
}

/** A changed file with signed counts; hover or focus it for the hunk. */
export function ToolChipsDiff({
	file,
	added,
	removed = 0,
	lines,
	label = `Preview changes to ${file}`,
	index,
	className,
}: ToolChipsDiffProps) {
	const { styles } = useToolChips("ToolChipsDiff");
	const counts = (
		<>
			<span className={styles.added()}>+{added}</span>
			{removed > 0 ? <span className={styles.removed()}>−{removed}</span> : null}
		</>
	);
	const chip = (
		<>
			<span className={styles.diffFile()}>{file}</span>
			{counts}
		</>
	);
	if (!lines?.length)
		return (
			<span
				data-slot="tool-chips-diff"
				className={cn(styles.diff(), className)}
				style={indexStyle(index)}
			>
				{chip}
			</span>
		);
	return (
		<HoverCard>
			<HoverCardTrigger
				data-slot="tool-chips-diff"
				// The trigger renders an anchor without href, which the tab order skips.
				tabIndex={0}
				aria-label={label}
				className={cn(styles.diff(), className)}
				style={indexStyle(index)}
			>
				{chip}
			</HoverCardTrigger>
			<HoverCardContent align="start" className={styles.preview()}>
				<div className={styles.previewHead()}>
					<span className="min-w-0 truncate text-muted-foreground">{file}</span>
					<span className="flex shrink-0 gap-1.5">{counts}</span>
				</div>
				<div className={styles.previewBody()}>
					{lines.map((line, lineIndex) => (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: hunk lines repeat and never reorder.
							key={lineIndex}
							data-tone={line.tone}
							className={styles.previewLine()}
						>
							<span aria-hidden="true" className="w-3 shrink-0 select-none">
								{line.tone === "add" ? "+" : line.tone === "del" ? "−" : " "}
							</span>
							<span className="min-w-0 truncate">{line.text}</span>
						</div>
					))}
				</div>
			</HoverCardContent>
		</HoverCard>
	);
}

/** Files folded out of view, e.g. "+2 more". */
export function ToolChipsMore({ className, ...props }: ComponentProps<"span">) {
	const { styles } = useToolChips("ToolChipsMore");
	return (
		<span
			data-slot="tool-chips-more"
			className={cn(styles.more(), className)}
			{...props}
		/>
	);
}
