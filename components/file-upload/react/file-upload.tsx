"use client";

import {
	type ComponentProps,
	createContext,
	type ReactNode,
	type RefObject,
	useContext,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";
import { Button } from "../../button/react/button";
import { FieldError } from "../../field/react/field";
import { cn } from "../../lib/cn";
import { transitionMs } from "../../lib/motion";
import { Progress } from "../../progress/react/progress";
import {
	aimAt,
	FILE_UPLOAD_LABELS,
	type FileRejection,
	type FileUploadLabels,
	fileCount,
	fileMeta,
	isImage,
	rejectionMessage,
	replay,
	splitFiles,
	statusLabel,
	type UploadFile,
	uploadHint,
	uploadSummary,
} from "../core";
import {
	FILE_GLYPHS,
	FILE_SHEET,
	FILE_UPLOAD_ACTION_SIZE,
	FILE_UPLOAD_PROGRESS_SIZE,
	type FileKind,
	type FileUploadSize,
	type FileUploadStatus,
	type FileUploadVariant,
	fileKind,
	fileLabel,
	fileUpload,
	isCompactZone,
} from "../variants";

export type {
	FileRejection,
	FileUploadLabels,
	FileUploadSize,
	FileUploadStatus,
	FileUploadVariant,
	UploadFile,
};

type UploadCtx = {
	files: UploadFile[];
	variant: FileUploadVariant;
	size: FileUploadSize;
	labels: FileUploadLabels;
	disabled: boolean;
	dragging: boolean;
	setDragging: (on: boolean) => void;
	rejections: FileRejection[];
	maxSize?: number;
	maxFiles?: number;
	hint: string;
	hintId: string;
	compactAt?: number;
	previews: Record<string, string>;
	zone: RefObject<HTMLButtonElement | null>;
	browse: () => void;
	take: (list: FileList | null) => void;
};

const UploadContext = createContext<UploadCtx | null>(null);

function useUpload(part: string): UploadCtx {
	const ctx = useContext(UploadContext);
	if (!ctx) throw new Error(`${part} must be used inside <FileUpload>`);
	return ctx;
}

export interface FileUploadProps extends Omit<ComponentProps<"div">, "onDrop"> {
	/** Files the parent is tracking; it owns uploading and progress. */
	files: UploadFile[];
	/** Accepted files from a drop or the picker, already validated. */
	onFilesAdded: (files: File[]) => void;
	/** Files turned away by `accept`, `maxSize` or `maxFiles`; FileUploadError lists them too. */
	onReject?: (rejections: FileRejection[]) => void;
	/** Controlled refusals from the last drop or pick; pass `[]` to clear FileUploadError. */
	rejections?: FileRejection[];
	/** Every drop or pick sets the refusals, `[]` when all were accepted. */
	onRejectionsChange?: (rejections: FileRejection[]) => void;
	/** Same syntax as the input attribute: `"image/*,.pdf"`. */
	accept?: string;
	/** Largest file in bytes. */
	maxSize?: number;
	maxFiles?: number;
	multiple?: boolean;
	disabled?: boolean;
	/** `default`: a roomy drop zone; `inline`: a slim bar from the start. */
	variant?: FileUploadVariant;
	size?: FileUploadSize;
	labels?: Partial<FileUploadLabels>;
	/** Once the list holds this many files, the drop zone folds to a slim bar; a drag brings it back. */
	compactAt?: number;
}

/** The root: validation, the hidden file input and the live summary. Compose the parts inside. */
export function FileUpload({
	files,
	onFilesAdded,
	onReject,
	rejections: rejectionsProp,
	onRejectionsChange,
	accept,
	maxSize,
	maxFiles,
	multiple = true,
	disabled = false,
	variant = "default",
	size = "default",
	labels: labelsProp,
	compactAt,
	className,
	children,
	...props
}: FileUploadProps) {
	const labels = { ...FILE_UPLOAD_LABELS, ...labelsProp };
	const hintId = useId();
	const input = useRef<HTMLInputElement>(null);
	const zone = useRef<HTMLButtonElement>(null);
	const [dragging, setDragging] = useState(false);
	const [rejectionsState, setRejections] = useState<FileRejection[]>([]);
	const rejections = rejectionsProp ?? rejectionsState;
	const previews = usePreviews(files);

	function take(list: FileList | null) {
		if (!list?.length || disabled) return;
		const { accepted, rejected } = splitFiles(Array.from(list), {
			accept,
			maxSize,
			maxFiles,
			current: files.length,
		});
		setRejections(rejected);
		onRejectionsChange?.(rejected);
		if (rejected.length) onReject?.(rejected);
		// Any refusal shakes; a clean drop lands. Restarted on every take.
		const el = zone.current;
		if (el) replay(el, rejected.length ? "nudge" : "landed");
		if (accepted.length) onFilesAdded(accepted);
	}

	const ctx: UploadCtx = {
		files,
		variant,
		size,
		labels,
		disabled,
		dragging,
		setDragging,
		rejections,
		maxSize,
		maxFiles,
		hint: uploadHint(labels, accept, maxSize),
		hintId,
		compactAt,
		previews,
		zone,
		browse: () => input.current?.click(),
		take,
	};

	return (
		<UploadContext.Provider value={ctx}>
			<div
				data-slot="file-upload"
				data-variant={variant}
				className={cn(fileUpload({ variant, size }).root(), className)}
				{...props}
			>
				{children}
				<input
					ref={input}
					type="file"
					tabIndex={-1}
					aria-hidden
					className="sr-only"
					accept={accept}
					multiple={multiple}
					disabled={disabled}
					onChange={(e) => {
						take(e.currentTarget.files);
						e.currentTarget.value = "";
					}}
				/>
				<p aria-live="polite" className="sr-only">
					{uploadSummary(files, labels)}
				</p>
			</div>
		</UploadContext.Provider>
	);
}

export interface FileUploadDropzoneProps
	extends Omit<ComponentProps<"button">, "children"> {
	/** Replaces the default icon, title and hint. */
	children?: ReactNode;
}

/** The drop target and picker button; a drag-over, a refusal and the compact bar all show here. */
export function FileUploadDropzone({
	className,
	children,
	...props
}: FileUploadDropzoneProps) {
	const ctx = useUpload("FileUploadDropzone");
	const compact = isCompactZone(
		ctx.variant,
		ctx.files.length,
		ctx.dragging,
		ctx.compactAt,
	);
	const s = fileUpload({ variant: ctx.variant, size: ctx.size, compact });

	return (
		<button
			ref={ctx.zone}
			type="button"
			data-slot="file-upload-dropzone"
			data-dragging={ctx.dragging}
			data-compact={compact}
			disabled={ctx.disabled}
			aria-describedby={ctx.hint ? ctx.hintId : undefined}
			className={cn(s.zone(), className)}
			onClick={(e) => {
				aimAt(e.currentTarget);
				ctx.browse();
			}}
			onDragEnter={(e) => {
				e.preventDefault();
				ctx.setDragging(true);
			}}
			onDragOver={(e) => {
				e.preventDefault();
				aimAt(e.currentTarget, e.clientX, e.clientY);
			}}
			onDragLeave={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node | null))
					ctx.setDragging(false);
			}}
			onDrop={(e) => {
				e.preventDefault();
				aimAt(e.currentTarget, e.clientX, e.clientY);
				ctx.setDragging(false);
				ctx.take(e.dataTransfer.files);
			}}
			onPaste={(e) => {
				if (!e.clipboardData.files.length) return;
				e.preventDefault();
				aimAt(e.currentTarget);
				ctx.take(e.clipboardData.files);
			}}
			{...props}
		>
			<span aria-hidden className={s.zoneRing()} />
			{children ?? (
				<>
					<span aria-hidden className={s.zoneIcon()}>
						<UploadIcon />
					</span>
					<span className={s.zoneCopy()}>
						<span className={s.zoneTitle()}>
							{ctx.dragging ? (
								ctx.labels.dropping
							) : compact ? (
								ctx.labels.title
							) : (
								<>
									{ctx.labels.title} {ctx.labels.or}{" "}
									<span className={s.zoneBrowse()}>{ctx.labels.browse}</span>
								</>
							)}
						</span>
						{ctx.hint ? (
							<span id={ctx.hintId} className={s.zoneHint()}>
								{ctx.hint}
							</span>
						) : null}
					</span>
					{compact ? (
						<span aria-hidden className={s.zoneBrowse()}>
							{ctx.labels.browse}
						</span>
					) : null}
				</>
			)}
		</button>
	);
}

/** One line per turned-away file, read from the last drop or pick. */
export function FileUploadError({ className }: { className?: string }) {
	const ctx = useUpload("FileUploadError");
	return (
		<FieldError
			className={className}
			errors={ctx.rejections.map((r) => ({
				message: rejectionMessage(r, ctx.labels, {
					maxSize: ctx.maxSize,
					maxFiles: ctx.maxFiles,
				}),
			}))}
		/>
	);
}

export function FileUploadList({ className, ...props }: ComponentProps<"ul">) {
	const ctx = useUpload("FileUploadList");
	if (!ctx.files.length) return null;
	return (
		<ul
			data-slot="file-upload-list"
			className={cn(
				fileUpload({ variant: ctx.variant, size: ctx.size }).list(),
				className,
			)}
			{...props}
		/>
	);
}

export interface FileUploadListHeaderProps
	extends Omit<ComponentProps<"div">, "children"> {
	/** Shows Clear all; empty the files you track in it. */
	onClear?: () => void;
}

/** "3 files" above the rows, with Clear all when `onClear` is passed. Hidden while the list is empty. */
export function FileUploadListHeader({
	onClear,
	className,
	...props
}: FileUploadListHeaderProps) {
	const ctx = useUpload("FileUploadListHeader");
	if (!ctx.files.length) return null;
	return (
		<div
			data-slot="file-upload-list-header"
			className={cn(
				fileUpload({ variant: ctx.variant, size: ctx.size }).listHeader(),
				className,
			)}
			{...props}
		>
			<span aria-hidden>{fileCount(ctx.files.length, ctx.labels)}</span>
			{onClear ? (
				<Button variant="outline" size="xs" roundness="full" onClick={onClear}>
					{ctx.labels.clear}
				</Button>
			) : null}
		</div>
	);
}

export interface FileUploadItemProps extends Omit<ComponentProps<"li">, "children"> {
	file: UploadFile;
	/** Shows a remove action; the row folds shut before this runs. */
	onRemove?: () => void;
	/** Shows a retry action on a failed upload. */
	onRetry?: () => void;
}

/** One file row: thumbnail, name, state, and a progress bar that turns green once done. */
export function FileUploadItem({
	file: item,
	onRemove,
	onRetry,
	className,
	...props
}: FileUploadItemProps) {
	const ctx = useUpload("FileUploadItem");
	const { labels, size } = ctx;
	const status = item.status;
	const s = fileUpload({ variant: ctx.variant, size, status });
	const root = useRef<HTMLLIElement>(null);
	const [leaving, setLeaving] = useState(false);
	const name = item.file.name;
	const preview = ctx.previews[item.id];
	const clamped = Math.min(100, Math.max(0, item.progress));
	const done = status === "done";
	const meta = fileMeta(item, fileLabel(name, item.file.type), labels);

	// A ref, so parent re-renders during the fold (progress ticks) don't restart the timer.
	const remove = useRef(onRemove);
	useEffect(() => {
		remove.current = onRemove;
	});
	// Removal waits for the fold, then hands back; under reduced motion it runs at once.
	useEffect(() => {
		if (!leaving) return;
		const ms = root.current ? transitionMs(root.current) : 0;
		const timer = setTimeout(() => remove.current?.(), ms);
		return () => clearTimeout(timer);
	}, [leaving]);

	return (
		<li
			ref={root}
			data-slot="file-upload-item"
			data-status={status}
			data-leaving={leaving}
			className={cn(s.item(), className)}
			{...props}
		>
			{/* The clip folds to 0; the row's own padding could not. */}
			<div className="min-h-0 overflow-hidden">
				<div className={s.row()}>
					<span aria-hidden className={s.thumb()}>
						{preview ? (
							<img src={preview} alt="" className={s.thumbImage()} />
						) : (
							<KindIcon kind={fileKind(name, item.file.type)} />
						)}
					</span>
					<div className={s.body()}>
						<div className={s.line()}>
							<span className={s.name()} title={name}>
								{name}
							</span>
							{status === "uploading" ? (
								<span className={s.percent()}>{Math.round(clamped)}%</span>
							) : (
								<span className={s.status()}>
									<StatusIcon key={status} status={status} />
									<span className="sr-only">{labels[statusLabel(status)]}</span>
								</span>
							)}
						</div>
						<div className={s.progress()}>
							<Progress
								value={done ? 100 : clamped}
								size={FILE_UPLOAD_PROGRESS_SIZE[size]}
								tone={done ? "success" : "default"}
								label={`${name}, ${labels[statusLabel(status)]}`}
							/>
						</div>
						<span className={s.meta()}>{meta}</span>
					</div>
					{onRetry || onRemove ? (
						<span className={s.actions()}>
							{status === "error" && onRetry ? (
								<Button
									variant="ghost"
									size={FILE_UPLOAD_ACTION_SIZE[size]}
									roundness="full"
									aria-label={`${labels.retry} ${name}`}
									onClick={onRetry}
								>
									<RetryIcon />
								</Button>
							) : null}
							{onRemove ? (
								<Button
									variant="ghost"
									size={FILE_UPLOAD_ACTION_SIZE[size]}
									roundness="full"
									aria-label={`${labels.remove} ${name}`}
									disabled={leaving}
									onClick={() => setLeaving(true)}
								>
									<CloseIcon />
								</Button>
							) : null}
						</span>
					) : null}
				</div>
			</div>
		</li>
	);
}

/** Object URLs for image files, revoked when a file leaves the list or on unmount. */
function usePreviews(files: UploadFile[]): Record<string, string> {
	const cache = useRef(new Map<string, string>());
	const ids = files.map((f) => f.id).join("|");
	// Keyed by the id list, not array identity, so progress updates keep the same URLs.
	// biome-ignore lint/correctness/useExhaustiveDependencies: ids only invalidate it on change; files left out on purpose, the listed values decide when it runs.
	const previews = useMemo(() => {
		const next = new Map<string, string>();
		for (const item of files) {
			if (!isImage(item.file)) continue;
			next.set(item.id, cache.current.get(item.id) ?? URL.createObjectURL(item.file));
		}
		for (const [id, url] of cache.current) if (!next.has(id)) URL.revokeObjectURL(url);
		cache.current = next;
		return Object.fromEntries(next);
	}, [ids]);
	useEffect(
		() => () => {
			for (const url of cache.current.values()) URL.revokeObjectURL(url);
			cache.current.clear();
		},
		[],
	);
	return previews;
}

function UploadIcon() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
			<path d="M12 12v9" />
			<path d="m16 16-4-4-4 4" />
		</svg>
	);
}

/** The sheet outline with a glyph for what is inside. */
function KindIcon({ kind }: { kind: FileKind }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d={FILE_SHEET} />
			{FILE_GLYPHS[kind] ? <path d={FILE_GLYPHS[kind]} /> : null}
		</svg>
	);
}

/** A swapped-in glyph for a resting state: a clock, a check or a warning. Uploading shows the percent. */
function StatusIcon({ status }: { status: FileUploadStatus }) {
	return (
		<span className="file-status-in grid place-items-center">
			<svg
				aria-hidden
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				{status === "done" ? (
					<>
						<circle cx="12" cy="12" r="10" />
						<path d="m9 12 2 2 4-4" />
					</>
				) : status === "error" ? (
					<>
						<circle cx="12" cy="12" r="10" />
						<path d="M12 8v4M12 16h.01" />
					</>
				) : (
					<>
						<circle cx="12" cy="12" r="10" />
						<path d="M12 7v5l3 2" />
					</>
				)}
			</svg>
		</span>
	);
}

function RetryIcon() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4" />
			<path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
		</svg>
	);
}

function CloseIcon() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M18 6 6 18M6 6l12 12" />
		</svg>
	);
}
