"use client";

import { type ComponentProps, createContext, type ReactNode, useContext } from "react";
import { Button } from "../../button/react/button";
import { cn } from "../../lib/cn";
import { Progress } from "../../progress/react/progress";
import { RollingDigits } from "../../rolling-digits/react/rolling-digits";
import { TextTransition } from "../../text-transition/react/text-transition";
import {
	DOWNLOAD_STEPS,
	type DownloadSnapshot,
	type DownloadStep,
	type DownloadUnit,
	downloadDetail,
	downloadPercent,
	downloadPhase,
	stepIndex,
	stepState,
} from "../format";
import { DOWNLOAD_ACTION_GLYPH, DOWNLOAD_CARD_GLYPH } from "../icons";
import {
	type DownloadCardStatus,
	type DownloadCardVariant,
	downloadCard,
	downloadStep,
	downloadStepLabel,
} from "../variants";

export type { DownloadCardStatus, DownloadCardVariant, DownloadStep, DownloadUnit };

type Ctx = DownloadSnapshot & {
	steps: DownloadStep[];
	current: number;
	percent: number | undefined;
	variant: DownloadCardVariant;
};

const DownloadCardContext = createContext<Ctx | null>(null);

function useDownloadCard(part: string) {
	const context = useContext(DownloadCardContext);
	if (!context) throw new Error(`${part} must be inside DownloadCard`);
	return context;
}

const Glyph = ({ d, className }: { d: string; className?: string }) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.75"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden
		className={className}
	>
		<path d={d} />
	</svg>
);

export interface DownloadCardProps extends ComponentProps<"div"> {
	/** The job's steps in order, each with its own unit; one step hides the track. */
	steps?: DownloadStep[];
	/** Id of the live step. */
	step?: string;
	status?: DownloadCardStatus;
	/** Progress of the live step in its unit; leave it out for an indeterminate bar. */
	value?: number;
	/** Total of the live step; a `percent` step defaults to 100. */
	max?: number;
	/** Units per second; drives speed and time left. */
	rate?: number;
	/** Replaces the stats while `status` is `failed`. */
	error?: string;
	variant?: DownloadCardVariant;
}

/** Any long job as a card: a step pipeline over a live bar, with every value a prop. */
export function DownloadCard({
	steps = DOWNLOAD_STEPS,
	step,
	status = "running",
	value,
	max,
	rate,
	error,
	variant = "framed",
	className,
	children,
	...props
}: DownloadCardProps) {
	const current = stepIndex(steps, step, status);
	const live = steps[Math.min(current, steps.length - 1)] ?? DOWNLOAD_STEPS[0];
	const snapshot: DownloadSnapshot = { status, step: live, value, max, rate, error };
	const ctx: Ctx = {
		...snapshot,
		steps,
		current,
		percent: downloadPercent(snapshot),
		variant,
	};
	return (
		<DownloadCardContext.Provider value={ctx}>
			<div
				data-slot="download-card"
				data-variant={variant}
				data-status={status}
				data-step={steps[current]?.id}
				className={cn(downloadCard({ variant, status }).root(), className)}
				{...props}
			>
				{children}
				{/* Announces step and status changes only, not every tick. */}
				<span className="sr-only" role="status">
					{status === "running" ? live.label : `${live.label}: ${status}`}
				</span>
			</div>
		</DownloadCardContext.Provider>
	);
}

/** The inset body in `framed`; header, steps and bar go here, the footer stays outside. */
export function DownloadCardContent({ className, ...props }: ComponentProps<"div">) {
	const { variant } = useDownloadCard("DownloadCardContent");
	return (
		<div
			data-slot="download-card-content"
			className={cn(downloadCard({ variant }).content(), className)}
			{...props}
		/>
	);
}

export function DownloadCardHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="download-card-header"
			className={cn(downloadCard().header(), className)}
			{...props}
		/>
	);
}

/** A status-tinted tile ringed by the live step's progress; children replace the glyph. */
export function DownloadCardMedia({
	className,
	children,
	...props
}: ComponentProps<"div">) {
	const { status, percent } = useDownloadCard("DownloadCardMedia");
	const s = downloadCard({ status });
	return (
		<div
			data-slot="download-card-media"
			aria-hidden
			className={cn(s.media(), className)}
			{...props}
		>
			<svg viewBox="0 0 44 44" aria-hidden className={s.mediaRing()}>
				<circle cx="22" cy="22" r="20.5" className={s.mediaTrack()} />
				<circle
					cx="22"
					cy="22"
					r="20.5"
					pathLength={100}
					strokeDasharray={100}
					strokeDashoffset={100 - (percent ?? 0)}
					className={s.mediaFill()}
				/>
			</svg>
			<span className={s.mediaTile()}>
				{children ?? (
					<Glyph key={status} d={DOWNLOAD_CARD_GLYPH[status]} className="pop-in" />
				)}
			</span>
		</div>
	);
}

export function DownloadCardText({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="download-card-text"
			className={cn(downloadCard().text(), className)}
			{...props}
		/>
	);
}

export function DownloadCardTitle({ className, ...props }: ComponentProps<"p">) {
	return (
		<p
			data-slot="download-card-title"
			className={cn(downloadCard().title(), className)}
			{...props}
		/>
	);
}

export function DownloadCardDescription({ className, ...props }: ComponentProps<"p">) {
	return (
		<p
			data-slot="download-card-description"
			className={cn(downloadCard().description(), className)}
			{...props}
		/>
	);
}

/** The live step's share as a rolling figure; hidden while unmeasured, queued or done. */
export function DownloadCardPercent({ className, ...props }: ComponentProps<"span">) {
	const { status, percent } = useDownloadCard("DownloadCardPercent");
	if (percent === undefined || status === "queued" || status === "done") return null;
	return (
		<span
			data-slot="download-card-percent"
			aria-hidden
			className={cn(downloadCard({ status }).percent(), className)}
			{...props}
		>
			<RollingDigits
				value={Math.floor(percent)}
				variant="odometer"
				coalesce
				startOnView={false}
			/>
			%
		</span>
	);
}

/** The step track; renders nothing for a single-step job. */
export function DownloadCardSteps({ className, ...props }: ComponentProps<"ol">) {
	const { steps, current, status } = useDownloadCard("DownloadCardSteps");
	if (steps.length < 2) return null;
	return (
		<ol
			data-slot="download-card-steps"
			aria-label="Steps"
			className={cn(downloadCard().steps(), className)}
			{...props}
		>
			{steps.map((entry, index) => {
				const state = stepState(index, current);
				const s = downloadStep({ state, failed: status === "failed" });
				return (
					<li key={entry.id} className={s.item()}>
						{index > 0 && (
							<span aria-hidden className={s.line()}>
								<span className={s.fill()} />
							</span>
						)}
						<span
							data-state={state}
							aria-current={state === "current" ? "step" : undefined}
							className={s.pill()}
						>
							{state === "done" ? (
								<Glyph d={DOWNLOAD_ACTION_GLYPH.tick} />
							) : (
								<span className={s.dot()}>
									{state === "current" && status === "running" && (
										<span className={s.pulse()} />
									)}
								</span>
							)}
							<span className={downloadStepLabel({ current: state === "current" })}>
								{entry.label}
							</span>
						</span>
					</li>
				);
			})}
		</ol>
	);
}

/** The live step's bar; it restarts empty when the step changes instead of running backwards. */
export function DownloadCardProgress({
	label,
	className,
}: {
	/** Accessible name, usually the file, model or job name. */
	label: string;
	className?: string;
}) {
	const { status, percent, steps, current } = useDownloadCard("DownloadCardProgress");
	return (
		<Progress
			key={steps[current]?.id ?? "done"}
			tone={
				status === "failed" ? "destructive" : status === "done" ? "success" : "default"
			}
			label={label}
			value={Math.round(percent ?? 0)}
			indeterminate={status === "running" && percent === undefined}
			className={cn(downloadCard({ status }).bar(), className)}
		/>
	);
}

/** Stats and actions; in `framed` it sits on the rim below the content. */
export function DownloadCardFooter({ className, ...props }: ComponentProps<"div">) {
	const { variant } = useDownloadCard("DownloadCardFooter");
	return (
		<div
			data-slot="download-card-footer"
			className={cn(downloadCard({ variant }).footer(), className)}
			{...props}
		/>
	);
}

/** The phase, animated only when the step or status changes, then the live figures. */
export function DownloadCardStats({
	className,
	children,
	...props
}: ComponentProps<"p">) {
	const card = useDownloadCard("DownloadCardStats");
	const s = downloadCard({ status: card.status });
	const detail = downloadDetail(card);
	return (
		<p data-slot="download-card-stats" className={cn(s.stats(), className)} {...props}>
			{children ?? (
				<>
					<TextTransition
						text={downloadPhase(card)}
						variant="shared-axis-y"
						className={s.phase()}
					/>
					{detail && ` · ${detail}`}
				</>
			)}
		</p>
	);
}

export function DownloadCardActions({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="download-card-actions"
			className={cn(downloadCard().actions(), className)}
			{...props}
		/>
	);
}

type ActionProps = { className?: string; children?: ReactNode };

/** The quiet button Pause, Cancel and Retry share: an icon alone, or text when children are given. */
export function DownloadCardAction({
	label,
	glyph,
	onClick,
	className,
	children,
	...props
}: ActionProps & {
	label: string;
	glyph: string;
	onClick: () => void;
	[key: `data-${string}`]: string;
}) {
	return (
		<Button
			{...props}
			size={children ? "sm" : "icon-sm"}
			variant="ghost"
			aria-label={children ? undefined : label}
			className={cn("text-muted-foreground hover:text-foreground", className)}
			onClick={onClick}
		>
			{children ?? <Glyph d={glyph} />}
		</Button>
	);
}

/** Pause while running, resume while paused; renders only with the matching handler. */
export function DownloadCardPause({
	onPause,
	onResume,
	...props
}: ActionProps & { onPause?: () => void; onResume?: () => void }) {
	const { status } = useDownloadCard("DownloadCardPause");
	if (status === "running" && onPause)
		return (
			<DownloadCardAction
				data-slot="download-card-pause"
				label="Pause"
				glyph={DOWNLOAD_ACTION_GLYPH.pause}
				onClick={onPause}
				{...props}
			/>
		);
	if (status === "paused" && onResume)
		return (
			<DownloadCardAction
				data-slot="download-card-pause"
				label="Resume"
				glyph={DOWNLOAD_ACTION_GLYPH.resume}
				onClick={onResume}
				{...props}
			/>
		);
	return null;
}

/** Renders until the job finishes or fails, and only with a handler. */
export function DownloadCardCancel({
	onCancel,
	...props
}: ActionProps & { onCancel?: () => void }) {
	const { status } = useDownloadCard("DownloadCardCancel");
	if (!onCancel || status === "done" || status === "failed") return null;
	return (
		<DownloadCardAction
			data-slot="download-card-cancel"
			label="Cancel"
			glyph={DOWNLOAD_ACTION_GLYPH.cancel}
			onClick={onCancel}
			{...props}
		/>
	);
}

/** Renders only after a failure, and only with a handler. */
export function DownloadCardRetry({
	onRetry,
	...props
}: ActionProps & { onRetry?: () => void }) {
	const { status } = useDownloadCard("DownloadCardRetry");
	if (!onRetry || status !== "failed") return null;
	return (
		<DownloadCardAction
			data-slot="download-card-retry"
			label="Retry"
			glyph={DOWNLOAD_ACTION_GLYPH.retry}
			onClick={onRetry}
			{...props}
		/>
	);
}
