import { type ComponentProps, createContext, useContext } from "react";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "../../collapsible/react/collapsible";
import { cn } from "../../lib/cn";
import { type TraceLineStatus, type TraceVariant, trace, traceLine } from "../variants";

export type { TraceLineStatus, TraceVariant };

const TraceContext = createContext(trace());
const useStyles = () => useContext(TraceContext);

export interface TraceProps extends ComponentProps<"div"> {
	variant?: TraceVariant;
}

/** The steps an agent takes: lines, links, buttons or collapsibles that open their detail. */
export function Trace({ className, variant = "plain", ...props }: TraceProps) {
	const styles = trace({ variant });
	return (
		<TraceContext.Provider value={styles}>
			<div
				data-slot="trace"
				data-variant={variant}
				className={cn(styles.root(), className)}
				{...props}
			/>
		</TraceContext.Provider>
	);
}

export interface TraceLineProps extends ComponentProps<"span"> {
	/** `running` shimmers the title, `error` turns the line red, `pending` dims it. */
	status?: Exclude<TraceLineStatus, "done">;
}

export function TraceLine({ className, status, ...props }: TraceLineProps) {
	return (
		<span
			data-slot="trace-line"
			data-status={status}
			className={cn(traceLine({ status: status ?? "done" }), className)}
			{...props}
		/>
	);
}

export function TraceIcon({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="trace-icon"
			aria-hidden="true"
			className={cn(useStyles().icon(), className)}
			{...props}
		/>
	);
}

export function TraceTitle({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="trace-title"
			className={cn(useStyles().title(), className)}
			{...props}
		/>
	);
}

export function TraceDescription({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="trace-description"
			className={cn(useStyles().description(), className)}
			{...props}
		/>
	);
}

/** A line that opens its detail; controlled with `open` and `onOpenChange`, or on its own. */
export function TraceCollapsible({
	className,
	...props
}: ComponentProps<typeof Collapsible>) {
	return (
		<Collapsible
			data-slot="trace-collapsible"
			className={cn(useStyles().collapsible(), className)}
			{...props}
		/>
	);
}

export function TraceCollapsibleTrigger({
	className,
	...props
}: ComponentProps<typeof CollapsibleTrigger>) {
	return (
		<CollapsibleTrigger
			data-slot="trace-collapsible-trigger"
			className={cn(useStyles().trigger(), className)}
			{...props}
		/>
	);
}

export function TraceCollapsibleContent({
	className,
	...props
}: ComponentProps<typeof CollapsibleContent>) {
	return (
		<CollapsibleContent
			data-slot="trace-collapsible-content"
			className={cn(useStyles().content(), className)}
			{...props}
		/>
	);
}
