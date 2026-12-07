"use client";

import {
	type ComponentProps,
	type CSSProperties,
	createContext,
	type KeyboardEvent,
	useContext,
	useRef,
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
import { MentionInput } from "../../mention-input/react/mention-input";
import {
	type AudioVoice,
	DELIVERY_TAGS,
	type DeliveryTag,
	deliveryTrigger,
	formatClock,
	nextVoice,
	type ScriptLine,
	SPEEDS,
	scriptSeconds,
	voiceOrbStyle,
} from "../script";
import { type AudioComposerVariant, audioComposer } from "../variants";

export type { AudioComposerVariant, AudioVoice, DeliveryTag, ScriptLine };

type Ctx = {
	lines: ScriptLine[];
	setLines: (next: ScriptLine[]) => void;
	voices: AudioVoice[];
	tags: DeliveryTag[];
	speed: number;
	setSpeed: (next: number) => void;
	speeds: number[];
	busy: boolean;
	variant: AudioComposerVariant;
	playing?: string;
	onPreview?: (line: ScriptLine) => void;
	onStopPreview?: () => void;
	newLine: (after?: number) => ScriptLine;
};

const AudioComposerContext = createContext<Ctx | null>(null);

function useAudioComposer(part: string) {
	const context = useContext(AudioComposerContext);
	if (!context) throw new Error(`${part} must be inside AudioComposer`);
	return context;
}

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

export interface AudioComposerProps
	extends Omit<
		ComposerProps,
		"onSubmit" | "variant" | "value" | "defaultValue" | "onValueChange"
	> {
	/** The script; pair with `onLinesChange`. */
	lines?: ScriptLine[];
	defaultLines?: ScriptLine[];
	onLinesChange?: (lines: ScriptLine[]) => void;
	/** Who can read a line; a new line goes to whoever did not speak last. */
	voices: AudioVoice[];
	/** Cues typed with `[`. Defaults to laughs, whispers, excited, sighs and pause. */
	tags?: DeliveryTag[];
	speed?: number;
	defaultSpeed?: number;
	onSpeedChange?: (speed: number) => void;
	speeds?: number[];
	/** Id of the line being previewed. */
	playing?: string;
	/** Renders each line's play button; leave it out to hide previews. */
	onPreview?: (line: ScriptLine) => void;
	onStopPreview?: () => void;
	/** The script with its speed, ready for the voice model. */
	onGenerate?: (lines: ScriptLine[], options: { speed: number }) => void;
	variant?: AudioComposerVariant;
}

/** Composer for voice agents: a script of lines, each with its speaker and delivery cues. */
export function AudioComposer({
	lines: linesProp,
	defaultLines,
	onLinesChange,
	voices,
	tags = DELIVERY_TAGS,
	speed: speedProp,
	defaultSpeed = 1,
	onSpeedChange,
	speeds = SPEEDS,
	playing,
	onPreview,
	onStopPreview,
	onGenerate,
	status = "idle",
	variant = "framed",
	children,
	...props
}: AudioComposerProps) {
	const [lines, setLines] = useControllable(
		linesProp,
		defaultLines ?? [{ id: "line-1", voice: voices[0]?.id ?? "", text: "", tags: [] }],
		onLinesChange,
	);
	const [speed, setSpeed] = useControllable(speedProp, defaultSpeed, onSpeedChange);
	const busy = status === "sending" || status === "thinking" || status === "streaming";
	const newLine = (after?: number) => ({
		id: crypto.randomUUID(),
		voice: nextVoice(lines, voices, after),
		text: "",
		tags: [],
	});
	return (
		<AudioComposerContext.Provider
			value={{
				lines,
				setLines,
				voices,
				tags,
				speed,
				setSpeed,
				speeds,
				busy,
				variant,
				playing,
				onPreview,
				onStopPreview,
				newLine,
			}}
		>
			{/* The script's words are Composer's value, so Generate wakes once a line has text. */}
			<Composer
				data-audio-composer=""
				value={lines.map((line) => line.text).join("\n")}
				clearOnSubmit={false}
				status={status}
				variant={variant}
				onSubmit={() =>
					onGenerate?.(
						lines.filter((line) => line.text.trim()),
						{ speed },
					)
				}
				{...props}
			>
				{children}
			</Composer>
		</AudioComposerContext.Provider>
	);
}

/** The ordered lines of the script. */
export function AudioComposerScript({ className, ...props }: ComponentProps<"ol">) {
	const { variant } = useAudioComposer("AudioComposerScript");
	return (
		<ol
			data-slot="audio-composer-script"
			aria-label="Script"
			className={cn(audioComposer({ variant }).script(), className)}
			{...props}
		/>
	);
}

/**
 * One line: who reads it, the words with `[` cues, a preview and remove. Enter starts the next
 * line, Backspace on an empty line removes it, and Ctrl or Cmd+Enter generates.
 */
export function AudioComposerLine({
	line,
	className,
}: {
	line: ScriptLine;
	className?: string;
}) {
	const ctx = useAudioComposer("AudioComposerLine");
	const s = audioComposer();
	const row = useRef<HTMLLIElement>(null);
	const index = ctx.lines.findIndex((entry) => entry.id === line.id);
	const voice = ctx.voices.find((entry) => entry.id === line.voice);
	const isPlaying = ctx.playing === line.id;
	const update = (patch: Partial<ScriptLine>) =>
		ctx.setLines(
			ctx.lines.map((entry) => (entry.id === line.id ? { ...entry, ...patch } : entry)),
		);
	// The list is read now: a removed row has left the DOM by the next frame.
	const focusLine = (id: string | undefined) => {
		const list = row.current?.parentElement;
		requestAnimationFrame(() =>
			list?.querySelector<HTMLTextAreaElement>(`[data-line="${id}"] textarea`)?.focus(),
		);
	};
	const remove = () => {
		if (ctx.lines.length < 2) return;
		ctx.setLines(ctx.lines.filter((entry) => entry.id !== line.id));
		focusLine(ctx.lines[index - 1]?.id ?? ctx.lines[index + 1]?.id);
	};
	const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.nativeEvent.isComposing) return;
		if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			row.current?.closest("form")?.requestSubmit();
		} else if (event.key === "Backspace" && line.text === "" && ctx.lines.length > 1) {
			event.preventDefault();
			remove();
		}
	};
	return (
		<li
			ref={row}
			data-slot="audio-composer-line"
			data-line={line.id}
			className={cn(s.line(), className)}
		>
			<DropdownMenu>
				<DropdownMenuTrigger
					disabled={ctx.busy}
					aria-label={`Voice: ${voice?.name ?? "none"}. Change`}
					render={<button type="button" className={s.voice()} />}
				>
					<AudioComposerVoiceOrb voice={line.voice} speaking={isPlaying} />
					<span className={s.voiceName()}>{voice?.name}</span>
				</DropdownMenuTrigger>
				<DropdownMenuContent side="right" align="start" className="w-max min-w-40">
					<ComposerMenuLabel>Read by</ComposerMenuLabel>
					{ctx.voices.map((entry) => (
						<ComposerMenuItem
							key={entry.id}
							active={entry.id === line.voice}
							onClick={() => update({ voice: entry.id })}
						>
							<ComposerMenuIcon>
								<AudioComposerVoiceOrb voice={entry.id} className="size-4" />
							</ComposerMenuIcon>
							<ComposerMenuText>
								<ComposerMenuTitle>{entry.name}</ComposerMenuTitle>
								{entry.hint && <ComposerMenuHint>{entry.hint}</ComposerMenuHint>}
							</ComposerMenuText>
						</ComposerMenuItem>
					))}
				</DropdownMenuContent>
			</DropdownMenu>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: listens for keys bubbling from the field */}
			<div className={s.text()} onKeyDown={onKeyDown}>
				<MentionInput
					variant="ghost"
					className="[--mi-px:--spacing(1)] [--mi-py:--spacing(1)]"
					minRows={1}
					maxRows={6}
					disabled={ctx.busy}
					aria-label={`Line ${index + 1}, read by ${voice?.name ?? "nobody"}`}
					placeholder={index === 0 ? "Write a line; type [ for a cue" : "Next line"}
					triggers={[deliveryTrigger(ctx.tags)]}
					value={{ text: line.text, mentions: line.tags }}
					onValueChange={(next) => update({ text: next.text, tags: next.mentions })}
					submitOnEnter
					onSubmit={() => {
						const added = ctx.newLine(index);
						ctx.setLines([
							...ctx.lines.slice(0, index + 1),
							added,
							...ctx.lines.slice(index + 1),
						]);
						focusLine(added.id);
					}}
				/>
			</div>
			<span className={s.actions()}>
				{ctx.onPreview && (
					<button
						type="button"
						disabled={!line.text.trim()}
						aria-label={isPlaying ? `Stop line ${index + 1}` : `Play line ${index + 1}`}
						aria-pressed={isPlaying}
						className={cn(s.action(), isPlaying && s.playing())}
						onClick={() => (isPlaying ? ctx.onStopPreview?.() : ctx.onPreview?.(line))}
					>
						{isPlaying ? (
							<span aria-hidden data-motion="explanatory" className={s.bars()}>
								<span className={s.bar()} />
								<span className={s.bar()} />
								<span className={s.bar()} />
							</span>
						) : (
							<Glyph d="M8 5.5v13l10.5-6.5L8 5.5Z" />
						)}
					</button>
				)}
				{ctx.lines.length > 1 && (
					<button
						type="button"
						disabled={ctx.busy}
						aria-label={`Remove line ${index + 1}`}
						className={cn(s.action(), s.remove())}
						onClick={remove}
					>
						<Glyph d="M18 6 6 18M6 6l12 12" />
					</button>
				)}
			</span>
		</li>
	);
}

/** A voice's orb: its pigment at rest, swirling while `speaking`. */
export function AudioComposerVoiceOrb({
	voice,
	speaking = false,
	className,
}: {
	voice: string;
	speaking?: boolean;
	className?: string;
}) {
	const { voices } = useAudioComposer("AudioComposerVoiceOrb");
	return (
		<span
			data-slot="audio-composer-voice-orb"
			data-speaking={speaking}
			data-motion="explanatory"
			aria-hidden
			className={cn(audioComposer().orb(), className)}
			style={voiceOrbStyle(voices, voice) as CSSProperties}
		/>
	);
}

/** Adds a line at the end, read by whoever did not speak last. */
export function AudioComposerAddLine({
	className,
	children,
}: {
	className?: string;
	children?: string;
}) {
	const ctx = useAudioComposer("AudioComposerAddLine");
	const ref = useRef<HTMLButtonElement>(null);
	return (
		<button
			ref={ref}
			type="button"
			data-slot="audio-composer-add"
			disabled={ctx.busy}
			className={cn(audioComposer().add(), className)}
			onClick={() => {
				const added = ctx.newLine();
				ctx.setLines([...ctx.lines, added]);
				requestAnimationFrame(() =>
					ref.current
						?.closest("form")
						?.querySelector<HTMLTextAreaElement>(`[data-line="${added.id}"] textarea`)
						?.focus(),
				);
			}}
		>
			<Glyph d="M12 5v14M5 12h14" />
			{children ?? "Line"}
		</button>
	);
}

/** Reading speed: a chip and a menu of rates. */
export function AudioComposerSpeed({ className }: { className?: string }) {
	const { speed, setSpeed, speeds, busy } = useAudioComposer("AudioComposerSpeed");
	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				disabled={busy}
				render={
					<ComposerChip
						data-slot="audio-composer-speed"
						aria-label={`Speed: ${speed} times`}
						menu
						className={className}
					/>
				}
			>
				{speed}×
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start" side="top" className="w-max min-w-32">
				<ComposerMenuLabel>Speed</ComposerMenuLabel>
				{speeds.map((entry) => (
					<ComposerMenuItem
						key={entry}
						active={entry === speed}
						onClick={() => setSpeed(entry)}
					>
						<ComposerMenuText>
							<ComposerMenuTitle>{entry}×</ComposerMenuTitle>
						</ComposerMenuText>
					</ComposerMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

/** About how long the script runs at this speed, counting pauses. */
export function AudioComposerLength({ className }: { className?: string }) {
	const { lines, speed, tags } = useAudioComposer("AudioComposerLength");
	const seconds = scriptSeconds(lines, speed, tags);
	return (
		<span
			data-slot="audio-composer-length"
			className={cn(audioComposer().length(), className)}
		>
			<span className="sr-only">About</span>
			<span aria-hidden>~</span>
			{formatClock(seconds)}
		</span>
	);
}
