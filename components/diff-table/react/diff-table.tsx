"use client";

import {
	type ComponentProps,
	createContext,
	type MouseEvent,
	type ReactNode,
	useContext,
	useState,
} from "react";
import { Badge } from "../../badge/react/badge";
import { Button } from "../../button/react/button";
import { Checkbox } from "../../checkbox/react/checkbox";
import { cn } from "../../lib/cn";
import {
	DIFF_SIGN,
	type DiffRow,
	diffPlural,
	diffSummary,
	isDiffRowIncluded,
	seedDiffIncluded,
} from "../diff";
import { type DiffRowChange, diffRow, diffTable } from "../variants";

export type { DiffRow, DiffRowChange };

type DiffTableContextValue = {
	rows: DiffRow[];
	included: Record<string, boolean>;
	accepted: boolean;
	summary: ReturnType<typeof diffSummary>;
	setRow: (row: DiffRow, next: boolean) => void;
	apply: () => void;
};

const DiffTableContext = createContext<DiffTableContextValue | null>(null);

function useDiffTable(part: string) {
	const context = useContext(DiffTableContext);
	if (!context) throw new Error(`${part} must be inside DiffTable`);
	return context;
}

const s = diffTable();

export interface DiffTableProps extends Omit<ComponentProps<"div">, "children"> {
	/** Every changed row; counts and Apply read them, DiffTableRow renders each one. */
	rows: DiffRow[];
	/** Controlled include/exclude map, keyed by row key. Omit to let the table own it. */
	included?: Record<string, boolean>;
	defaultIncluded?: Record<string, boolean>;
	onIncludedChange?: (included: Record<string, boolean>) => void;
	accepted?: boolean;
	defaultAccepted?: boolean;
	onAcceptedChange?: (accepted: boolean) => void;
	onApply?: (includedKeys: string[]) => void;
	children?: ReactNode;
}

/** A proposed edit as a diff: each row has its own checkbox, and the whole row toggles it too. */
export function DiffTable({
	rows,
	included: includedProp,
	defaultIncluded,
	onIncludedChange,
	accepted: acceptedProp,
	defaultAccepted = false,
	onAcceptedChange,
	onApply,
	className,
	children,
	...props
}: DiffTableProps) {
	const [ownIncluded, setOwnIncluded] = useState(
		() => defaultIncluded ?? seedDiffIncluded(rows),
	);
	const included = includedProp ?? ownIncluded;
	const [ownAccepted, setOwnAccepted] = useState(defaultAccepted);
	const accepted = acceptedProp ?? ownAccepted;
	const summary = diffSummary(rows, included);

	const setRow = (row: DiffRow, next: boolean) => {
		const map = { ...included, [row.key]: next };
		if (includedProp === undefined) setOwnIncluded(map);
		onIncludedChange?.(map);
	};
	const apply = () => {
		if (acceptedProp === undefined) setOwnAccepted(true);
		onAcceptedChange?.(true);
		onApply?.(summary.keys);
	};

	return (
		<DiffTableContext.Provider
			value={{ rows, included, accepted, summary, setRow, apply }}
		>
			<div data-slot="diff-table" className={cn(s.root(), className)} {...props}>
				{children}
			</div>
		</DiffTableContext.Provider>
	);
}

export function DiffTableHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div data-slot="diff-table-header" className={cn(s.header(), className)} {...props} />
	);
}

export function DiffTableTitle({ className, ...props }: ComponentProps<"span">) {
	return (
		<span data-slot="diff-table-title" className={cn(s.title(), className)} {...props} />
	);
}

/** Live removal and addition counts of the included rows. */
export function DiffTableCounts({ className, ...props }: ComponentProps<"span">) {
	const { summary } = useDiffTable("DiffTableCounts");
	return (
		<span
			data-slot="diff-table-counts"
			aria-live="polite"
			className={cn(s.counts(), className)}
			{...props}
		>
			<Badge variant="destructive" size="sm">
				<span aria-hidden>
					{DIFF_SIGN.removed}
					{summary.removals}
				</span>
				<span className="sr-only">{diffPlural(summary.removals, "removal")}</span>
			</Badge>
			<Badge variant="success" size="sm">
				<span aria-hidden>
					{DIFF_SIGN.added}
					{summary.additions}
				</span>
				<span className="sr-only">{diffPlural(summary.additions, "addition")}</span>
			</Badge>
		</span>
	);
}

/** The inset table with its column headings; DiffTableRow children fill the body. */
export function DiffTableContent({
	className,
	children,
	...props
}: ComponentProps<"div">) {
	return (
		<div data-slot="diff-table-content" className={cn(s.body(), className)} {...props}>
			<table className={s.table()}>
				<thead>
					<tr>
						<th className={s.head()}>
							<span className="sr-only">Change</span>
						</th>
						<th className={s.head()}>Field</th>
						<th className={cn(s.head(), s.category())}>Category</th>
						<th className={cn(s.head(), s.detail())}>Detail</th>
						<th className={s.head()}>
							<span className="sr-only">Include</span>
						</th>
					</tr>
				</thead>
				<tbody>{children}</tbody>
			</table>
		</div>
	);
}

export function DiffTableRow({
	row,
	className,
	style,
	...props
}: { row: DiffRow } & Omit<ComponentProps<"tr">, "children" | "onClick">) {
	const { rows, included, accepted, setRow } = useDiffTable("DiffTableRow");
	const on = isDiffRowIncluded(row, included);
	const r = diffRow({ change: row.change, included: on, locked: accepted });
	const index = Math.max(
		rows.findIndex((entry) => entry.key === row.key),
		0,
	);
	// The checkbox handles its own clicks; the rest of the row is a larger pointer target.
	const onClick = (event: MouseEvent) => {
		if (accepted || (event.target as Element).closest("[data-slot=checkbox]")) return;
		setRow(row, !on);
	};
	return (
		<tr
			data-slot="diff-table-row"
			data-change={row.change}
			data-included={on}
			className={cn(r.row(), className)}
			style={{ animationDelay: `calc(var(--stagger-step) * ${index})`, ...style }}
			onClick={onClick}
			{...props}
		>
			<td className={r.sign()}>
				<span aria-hidden>{DIFF_SIGN[row.change]}</span>
				<span className="sr-only">{row.change}</span>
			</td>
			<td className={r.label()}>{row.label}</td>
			<td className={r.category()}>
				<Badge variant="outline" size="sm">
					{row.category}
				</Badge>
			</td>
			<td className={r.detail()}>{row.detail}</td>
			<td className={r.check()}>
				<Checkbox
					size="sm"
					checked={on}
					disabled={accepted}
					aria-label={`Include ${row.label}`}
					onCheckedChange={(next) => setRow(row, next)}
				/>
			</td>
		</tr>
	);
}

export function DiffTableFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div data-slot="diff-table-footer" className={cn(s.footer(), className)} {...props} />
	);
}

/** Hidden once the edit is applied. */
export function DiffTableHint({ className, ...props }: ComponentProps<"span">) {
	const { accepted } = useDiffTable("DiffTableHint");
	if (accepted) return null;
	return (
		<span data-slot="diff-table-hint" className={cn(s.hint(), className)} {...props} />
	);
}

/** Applies the included rows, then becomes the "N edits applied" confirmation. */
export function DiffTableApply({ className }: { className?: string }) {
	const { accepted, summary, apply } = useDiffTable("DiffTableApply");
	if (accepted)
		return (
			<Badge data-slot="diff-table-applied" variant="success" className="pop-in">
				{diffPlural(summary.total, "edit")} applied
			</Badge>
		);
	return (
		<Button
			data-slot="diff-table-apply"
			size="sm"
			disabled={summary.total === 0}
			onClick={apply}
			className={className}
		>
			Apply {diffPlural(summary.total, "change")}
		</Button>
	);
}
