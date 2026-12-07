"use client";

import {
	type ComponentProps,
	createContext,
	type ReactNode,
	useContext,
	useRef,
	useState,
} from "react";
import {
	Composer,
	ComposerChip,
	ComposerMenuHint,
	ComposerMenuIcon,
	ComposerMenuItem,
	ComposerMenuLabel,
	ComposerMenuText,
	ComposerMenuTitle,
	type ComposerProps,
} from "../../composer/react/composer";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from "../../dropdown-menu/react/dropdown-menu";
import { cn } from "../../lib/cn";
import { useControllable } from "../../lib/react/use-controllable";
import {
	aspectBox,
	IMAGE_ASPECTS,
	IMAGE_COUNTS,
	IMAGE_REFERENCE_ROLES,
	type ImageAspect,
	type ImageReference,
	type ImageReferenceRole,
	type ImageRequest,
	roleLabel,
} from "../options";
import { type ImageComposerVariant, imageComposer } from "../variants";

export type {
	ImageAspect,
	ImageComposerVariant,
	ImageReference,
	ImageReferenceRole,
	ImageRequest,
};

type Ctx = {
	references: ImageReference[];
	setReferences: (next: ImageReference[]) => void;
	roles: ImageReferenceRole[];
	onAddReferences?: (files: File[]) => void;
	aspect: string;
	setAspect: (next: string) => void;
	aspects: ImageAspect[];
	count: number;
	setCount: (next: number) => void;
	counts: number[];
	busy: boolean;
	variant: ImageComposerVariant;
};

const ImageComposerContext = createContext<Ctx | null>(null);

function useImageComposer(part: string) {
	const context = useContext(ImageComposerContext);
	if (!context) throw new Error(`${part} must be inside ImageComposer`);
	return context;
}

const CHEVRON = "m6 9 6 6 6-6";

const Glyph = ({ d }: { d: string }) => (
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

export interface ImageComposerProps
	extends Omit<ComposerProps, "onSubmit" | "variant" | "onAttach"> {
	/** Reference pictures with their roles; pair with `onReferencesChange`. */
	references?: ImageReference[];
	defaultReferences?: ImageReference[];
	onReferencesChange?: (references: ImageReference[]) => void;
	/** Files picked, dropped or pasted; upload them and add references. Leave it out to hide Add. */
	onAddReferences?: (files: File[]) => void;
	/** What a reference can steer. Defaults to style, subject, pose and palette. */
	roles?: ImageReferenceRole[];
	aspect?: string;
	defaultAspect?: string;
	onAspectChange?: (aspect: string) => void;
	aspects?: ImageAspect[];
	count?: number;
	defaultCount?: number;
	onCountChange?: (count: number) => void;
	counts?: number[];
	/** The trimmed prompt with everything the agent needs to draw it. */
	onGenerate?: (prompt: string, request: ImageRequest) => void;
	variant?: ImageComposerVariant;
}

/** Composer for image agents: role-tagged references over the prompt, shape, count, model and generate. */
export function ImageComposer({
	references: referencesProp,
	defaultReferences = [],
	onReferencesChange,
	onAddReferences,
	roles = IMAGE_REFERENCE_ROLES,
	aspect: aspectProp,
	defaultAspect,
	onAspectChange,
	aspects = IMAGE_ASPECTS,
	count: countProp,
	defaultCount,
	onCountChange,
	counts = IMAGE_COUNTS,
	onGenerate,
	status = "idle",
	variant = "framed",
	children,
	...props
}: ImageComposerProps) {
	const [references, setReferences] = useControllable(
		referencesProp,
		defaultReferences,
		onReferencesChange,
	);
	const [aspect, setAspect] = useControllable(
		aspectProp,
		defaultAspect ?? aspects[0]?.value ?? "1:1",
		onAspectChange,
	);
	const [count, setCount] = useControllable(
		countProp,
		defaultCount ?? counts[0] ?? 1,
		onCountChange,
	);
	const busy = status === "sending" || status === "thinking" || status === "streaming";
	return (
		<ImageComposerContext.Provider
			value={{
				references,
				setReferences,
				roles,
				onAddReferences,
				aspect,
				setAspect,
				aspects,
				count,
				setCount,
				counts,
				busy,
				variant,
			}}
		>
			<Composer
				data-image-composer=""
				status={status}
				variant={variant}
				clearOnSubmit={false}
				onAttach={onAddReferences}
				onSubmit={(prompt, { mentions }) =>
					onGenerate?.(prompt, { references, aspect, count, mentions })
				}
				{...props}
			>
				{children}
			</Composer>
		</ImageComposerContext.Provider>
	);
}

/** The rail above the prompt; it scrolls sideways once the references outgrow it. */
export function ImageComposerReferences({ className, ...props }: ComponentProps<"ul">) {
	const { variant } = useImageComposer("ImageComposerReferences");
	return (
		<ul
			data-slot="image-composer-references"
			aria-label="References"
			className={cn(imageComposer({ variant }).rail(), className)}
			{...props}
		/>
	);
}

/** One reference: the picture, a role the agent reads, and remove. */
export function ImageComposerReference({
	reference,
	className,
}: {
	reference: ImageReference;
	className?: string;
}) {
	const { references, setReferences, roles, busy } = useImageComposer(
		"ImageComposerReference",
	);
	const s = imageComposer();
	const label = roleLabel(roles, reference.role);
	const uploading = reference.progress !== undefined;
	const update = (patch: Partial<ImageReference> | null) =>
		setReferences(
			patch
				? references.map((entry) =>
						entry.id === reference.id ? { ...entry, ...patch } : entry,
					)
				: references.filter((entry) => entry.id !== reference.id),
		);
	return (
		<li
			data-slot="image-composer-reference"
			data-role={reference.role}
			className={cn(s.tile(), className)}
		>
			<img
				src={reference.src}
				alt={reference.alt ?? ""}
				data-uploading={uploading}
				className={s.image()}
			/>
			{uploading && (
				<span
					role="progressbar"
					aria-label="Uploading"
					aria-valuenow={reference.progress}
					className={s.progress()}
				>
					<span
						className={s.progressFill()}
						style={{ width: `${reference.progress}%` }}
					/>
				</span>
			)}
			<DropdownMenu>
				<DropdownMenuTrigger
					disabled={busy}
					aria-label={`Role: ${label}. Change`}
					render={<button type="button" className={s.role()} />}
				>
					{label}
					<Glyph d={CHEVRON} />
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start" side="top" className="w-max min-w-40">
					<ComposerMenuLabel>Use this picture for</ComposerMenuLabel>
					{roles.map((role) => (
						<ComposerMenuItem
							key={role.value}
							active={role.value === reference.role}
							onClick={() => update({ role: role.value })}
						>
							<ComposerMenuText>
								<ComposerMenuTitle>{role.label}</ComposerMenuTitle>
								<ComposerMenuHint>{role.hint}</ComposerMenuHint>
							</ComposerMenuText>
						</ComposerMenuItem>
					))}
				</DropdownMenuContent>
			</DropdownMenu>
			<button
				type="button"
				disabled={busy}
				aria-label={`Remove ${reference.alt || "reference"}`}
				className={s.remove()}
				onClick={() => update(null)}
			>
				<Glyph d="M18 6 6 18M6 6l12 12" />
			</button>
		</li>
	);
}

/** Opens the file picker and takes drops; wide with a hint until the first reference lands. */
export function ImageComposerAddReference({
	accept = "image/*",
	className,
	children,
}: {
	accept?: string;
	className?: string;
	children?: ReactNode;
}) {
	const { references, onAddReferences, busy } = useImageComposer(
		"ImageComposerAddReference",
	);
	const input = useRef<HTMLInputElement>(null);
	const [dragging, setDragging] = useState(false);
	if (!onAddReferences) return null;
	const s = imageComposer();
	const empty = references.length === 0;
	const take = (files: FileList | null) => {
		const images = [...(files ?? [])].filter((file) => file.type.startsWith("image/"));
		if (images.length) onAddReferences(images);
	};
	return (
		<li className={empty ? "flex flex-1" : "flex"}>
			<button
				type="button"
				data-slot="image-composer-add"
				data-dragging={dragging}
				disabled={busy}
				aria-label={empty ? undefined : "Add reference"}
				className={cn(s.add(), empty ? s.addEmpty() : "size-18", className)}
				onClick={() => input.current?.click()}
				onDragOver={(event) => {
					event.preventDefault();
					setDragging(true);
				}}
				onDragLeave={() => setDragging(false)}
				onDrop={(event) => {
					event.preventDefault();
					setDragging(false);
					take(event.dataTransfer.files);
				}}
			>
				<span className="size-5">
					<Glyph d="M12 5v14M5 12h14" />
				</span>
				{empty && (
					<span className="font-medium text-foreground text-sm">
						{children ?? "Add reference images"}
						<span className={s.addHint()}>Steer style, subject, pose or palette</span>
					</span>
				)}
				<input
					ref={input}
					type="file"
					accept={accept}
					multiple
					hidden
					onChange={(event) => {
						take(event.currentTarget.files);
						event.currentTarget.value = "";
					}}
				/>
			</button>
		</li>
	);
}

function AspectIcon({ ratio }: { ratio: number }) {
	const s = imageComposer();
	const box = aspectBox(ratio);
	return (
		<span aria-hidden className={s.aspect()}>
			<span
				className={s.aspectShape()}
				style={{ width: box.width, height: box.height }}
			/>
		</span>
	);
}

/** The picture's shape: a chip showing the outline, and a menu of shapes. */
export function ImageComposerAspect({ className }: { className?: string }) {
	const { aspect, setAspect, aspects, busy } = useImageComposer("ImageComposerAspect");
	const current = aspects.find((entry) => entry.value === aspect) ?? aspects[0];
	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				disabled={busy}
				render={
					<ComposerChip
						data-slot="image-composer-aspect"
						aria-label={`Shape: ${current?.label}`}
						icon={<AspectIcon ratio={current?.ratio ?? 1} />}
						menu
						className={className}
					/>
				}
			>
				{current?.value}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start" side="top" className="w-max min-w-40">
				<ComposerMenuLabel>Shape</ComposerMenuLabel>
				{aspects.map((entry) => (
					<ComposerMenuItem
						key={entry.value}
						active={entry.value === aspect}
						onClick={() => setAspect(entry.value)}
					>
						<ComposerMenuIcon>
							<AspectIcon ratio={entry.ratio} />
						</ComposerMenuIcon>
						<ComposerMenuText>
							<ComposerMenuTitle>{entry.label}</ComposerMenuTitle>
						</ComposerMenuText>
						<ComposerMenuHint>{entry.value}</ComposerMenuHint>
					</ComposerMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function CountIcon({ count }: { count: number }) {
	const s = imageComposer();
	const columns = count > 1 ? 2 : 1;
	return (
		<span
			aria-hidden
			className={s.grid()}
			style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
		>
			{Array.from({ length: Math.min(count, 4) }, (_, index) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: identical cells in a fixed order
				<span key={index} className={s.cell()} />
			))}
		</span>
	);
}

/** How many pictures one generation makes. */
export function ImageComposerCount({ className }: { className?: string }) {
	const { count, setCount, counts, busy } = useImageComposer("ImageComposerCount");
	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				disabled={busy}
				render={
					<ComposerChip
						data-slot="image-composer-count"
						aria-label={`${count} ${count === 1 ? "image" : "images"}`}
						icon={<CountIcon count={count} />}
						menu
						className={className}
					/>
				}
			>
				×{count}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start" side="top" className="w-max min-w-40">
				<ComposerMenuLabel>Images per run</ComposerMenuLabel>
				{counts.map((entry) => (
					<ComposerMenuItem
						key={entry}
						active={entry === count}
						onClick={() => setCount(entry)}
					>
						<ComposerMenuIcon>
							<CountIcon count={entry} />
						</ComposerMenuIcon>
						<ComposerMenuText>
							<ComposerMenuTitle>
								{entry} {entry === 1 ? "image" : "images"}
							</ComposerMenuTitle>
						</ComposerMenuText>
					</ComposerMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
