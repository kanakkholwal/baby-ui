"use client";

import {
	Avatar,
	AvatarFallback,
	Button,
	Composer,
	ComposerActions,
	ComposerAttachment,
	type ComposerAttachmentData,
	ComposerContent,
	ComposerEffort,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterNote,
	ComposerFooterStart,
	ComposerHeader,
	ComposerMenuHint,
	ComposerMenuIcon,
	ComposerMenuItem,
	ComposerMenuLabel,
	ComposerMenuText,
	ComposerMenuTitle,
	ComposerMode,
	ComposerModelContent,
	ComposerModelGroup,
	ComposerModelItem,
	ComposerModelLabel,
	ComposerModelPicker,
	ComposerModelTrigger,
	type ComposerStatus,
	ComposerSubmit,
	type ComposerVariant,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
	initials,
	Lightbox,
	LightboxBody,
	LightboxClose,
	LightboxContent,
	LightboxCounter,
	LightboxNext,
	LightboxPrevious,
	LightboxStage,
	LightboxToolbar,
	type Mention,
} from "@baby-ui/react";
import { useEffect, useRef, useState } from "react";
import {
	COMPOSER_ATTACHMENTS,
	COMPOSER_COMMANDS,
	COMPOSER_EFFORTS,
	COMPOSER_MODELS,
	COMPOSER_PATHS,
	COMPOSER_PERMISSIONS,
	COMPOSER_PICKS,
	COMPOSER_PLUGINS,
	COMPOSER_SUGGESTIONS,
	kindOf,
} from "../data/composer";
import { MENTION_CHANNELS, MENTION_PEOPLE } from "../data/mentions";

// Demo preview for a mention: the person or channel it names, from the sample data.
function MentionCard({ mention }: { mention: Mention }) {
	const person = MENTION_PEOPLE.find((entry) => entry.id === mention.id);
	const channel = MENTION_CHANNELS.find((entry) => entry.id === mention.id);
	const command = COMPOSER_COMMANDS[0]?.items.find((entry) => entry.id === mention.id);
	return (
		<div className="flex items-center gap-2.5">
			<Avatar className="size-9">
				<AvatarFallback>
					{mention.kind === "person" ? initials(mention.label) : mention.char}
				</AvatarFallback>
			</Avatar>
			<div className="grid min-w-0">
				<span className="truncate font-medium text-sm">
					{mention.kind === "person" ? mention.label : `${mention.char}${mention.label}`}
				</span>
				<span className="truncate text-muted-foreground text-xs">
					{person?.role ?? channel?.description ?? command?.detail}
				</span>
			</div>
		</div>
	);
}

function Icon({ d, className }: { d: string; className?: string }) {
	return (
		<svg
			className={className}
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
}

// The reply arc the demo plays after a send; the component only renders the status it is given.
const SCRIPT: [ComposerStatus, number][] = [
	["sending", 700],
	["thinking", 1600],
	["streaming", 2200],
];

export function Example({
	send,
	status: forced,
	variant,
}: {
	send?: (text: string) => void;
	status?: ComposerStatus;
	variant?: ComposerVariant;
}) {
	const [value, setValue] = useState("");
	const [files, setFiles] = useState<ComposerAttachmentData[]>(COMPOSER_ATTACHMENTS);
	const [mode, setMode] = useState("Bypass all");
	const [model, setModel] = useState("gpt-5-6-mini");
	const [effort, setEffort] = useState(2);
	const [status, setStatus] = useState<ComposerStatus>("idle");
	const [viewer, setViewer] = useState<number | null>(null);
	const [note, setNote] = useState("");
	const images = files.flatMap((file) =>
		file.src ? [{ src: file.src, alt: file.name }] : [],
	);
	const timers = useRef<number[]>([]);
	const picks = useRef(0);
	const permission =
		COMPOSER_PERMISSIONS.find((entry) => entry.name === mode) ?? COMPOSER_PERMISSIONS[0];

	// Uploads land one at a time: the first file still climbing advances, the rest wait.
	const uploading = files.some((file) => file.progress !== undefined);
	useEffect(() => {
		if (!uploading) return;
		const tick = window.setInterval(() => {
			setFiles((all) => {
				const index = all.findIndex((file) => file.progress !== undefined);
				if (index < 0) return all;
				return all.map((file, i) => {
					if (i !== index) return file;
					const next = (file.progress ?? 0) + 12;
					return { ...file, progress: next >= 100 ? undefined : next };
				});
			});
		}, 120);
		return () => window.clearInterval(tick);
	}, [uploading]);

	const clear = () => {
		for (const id of timers.current) window.clearTimeout(id);
		timers.current = [];
	};
	useEffect(() => clear, []);

	const play = () => {
		clear();
		let at = 0;
		for (const [step, ms] of SCRIPT) {
			timers.current.push(window.setTimeout(() => setStatus(step), at));
			at += ms;
		}
		timers.current.push(window.setTimeout(() => setStatus("idle"), at));
	};

	const paste = (picked: File[]) => {
		setFiles((all) => [
			...all,
			...picked.map((file, i) => ({
				id: `paste-${Date.now()}-${i}`,
				name: file.name || "Pasted image.png",
				kind: kindOf(file),
				src: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
				progress: 0,
			})),
		]);
	};

	const attach = () => {
		const pick = COMPOSER_PICKS[picks.current % COMPOSER_PICKS.length];
		picks.current += 1;
		if (!pick) return;
		setFiles((all) => [...all, { ...pick, id: `pick-${picks.current}`, progress: 0 }]);
	};

	return (
		<div className="flex w-full flex-col items-center gap-5">
			<p className="text-balance text-center font-medium text-2xl text-foreground tracking-tight">
				What should we work on?
			</p>
			<Composer
				variant={variant}
				value={value}
				onValueChange={setValue}
				status={forced ?? status}
				onStop={() => {
					clear();
					setStatus("idle");
				}}
				onRetry={play}
				onAttach={paste}
				pasteFormat="markdown"
				onSubmit={(text) => {
					send?.(text);
					setFiles([]);
					play();
				}}
			>
				<ComposerHeader>
					{files.map((file) => (
						<ComposerAttachment
							key={file.id}
							attachment={file}
							onRemove={() => setFiles((all) => all.filter((f) => f.id !== file.id))}
							onOpen={() =>
								file.src
									? setViewer(images.findIndex((image) => image.src === file.src))
									: setNote(`Previewing ${file.name}`)
							}
						/>
					))}
				</ComposerHeader>
				<ComposerContent
					placeholder="Hi, what do you need today? Try @, # or /"
					people={MENTION_PEOPLE}
					channels={MENTION_CHANNELS}
					triggers={COMPOSER_COMMANDS}
					renderMentionCard={(mention) => <MentionCard mention={mention} />}
					onMentionAdd={(mention) => setNote(`Notified ${mention.label}`)}
					onMentionClick={(mention) =>
						setNote(
							`Opened ${mention.kind === "person" ? mention.label : `${mention.char}${mention.label}`}`,
						)
					}
				>
					{variant === "split" ? <ComposerSubmit /> : null}
				</ComposerContent>
				<ComposerFooter>
					<ComposerFooterStart>
						<ComposerActions>
							<ComposerMenuLabel>Add</ComposerMenuLabel>
							<ComposerMenuItem onClick={attach}>
								<ComposerMenuIcon>
									<Icon d={COMPOSER_PATHS.clip} />
								</ComposerMenuIcon>
								<ComposerMenuTitle>Files and folders</ComposerMenuTitle>
							</ComposerMenuItem>
							<ComposerMenuItem>
								<ComposerMenuIcon>
									<Icon d={COMPOSER_PATHS.goal} />
								</ComposerMenuIcon>
								<ComposerMenuTitle>Goal</ComposerMenuTitle>
								<ComposerMenuHint>Set a goal for faster results</ComposerMenuHint>
							</ComposerMenuItem>
							<ComposerMenuItem onClick={() => setMode("Plan mode")}>
								<ComposerMenuIcon>
									<Icon d={COMPOSER_PATHS.plan} />
								</ComposerMenuIcon>
								<ComposerMenuTitle>Plan mode</ComposerMenuTitle>
								<ComposerMenuHint>Manage complex tasks</ComposerMenuHint>
							</ComposerMenuItem>
							<ComposerMenuLabel>Plugins</ComposerMenuLabel>
							{COMPOSER_PLUGINS.map((plugin) => (
								<ComposerMenuItem key={plugin.name}>
									<ComposerMenuIcon>
										<span
											className={`grid size-5 place-items-center rounded-md text-white ${plugin.tone}`}
										>
											<Icon d={plugin.icon} className="size-3" />
										</span>
									</ComposerMenuIcon>
									<ComposerMenuTitle>{plugin.name}</ComposerMenuTitle>
									<ComposerMenuHint>{plugin.hint}</ComposerMenuHint>
								</ComposerMenuItem>
							))}
						</ComposerActions>
						<DropdownMenu>
							<DropdownMenuTrigger
								render={
									<ComposerMode
										icon={<Icon d={permission?.icon ?? COMPOSER_PATHS.gauge} />}
									/>
								}
							>
								{mode}
							</DropdownMenuTrigger>
							<DropdownMenuContent align="start" side="top" className="w-max min-w-64">
								<ComposerMenuLabel>
									Permissions
									<a href="#permissions">
										Learn more<span className="sr-only"> about permissions</span>
									</a>
								</ComposerMenuLabel>
								{COMPOSER_PERMISSIONS.map((entry) => (
									<ComposerMenuItem
										key={entry.name}
										active={entry.name === mode}
										onClick={() => setMode(entry.name)}
									>
										<ComposerMenuIcon>
											<Icon d={entry.icon} />
										</ComposerMenuIcon>
										<ComposerMenuText>
											<ComposerMenuTitle>{entry.name}</ComposerMenuTitle>
											<ComposerMenuHint>{entry.hint}</ComposerMenuHint>
										</ComposerMenuText>
									</ComposerMenuItem>
								))}
							</DropdownMenuContent>
						</DropdownMenu>
					</ComposerFooterStart>
					{variant === "split" ? (
						<ComposerFooterNote>
							Agents can make mistakes. Check important work.
						</ComposerFooterNote>
					) : null}
					<ComposerFooterEnd>
						<ComposerModelPicker>
							<ComposerModelTrigger>
								{COMPOSER_MODELS.find((entry) => entry.value === model)?.name}
							</ComposerModelTrigger>
							<ComposerModelContent>
								<ComposerModelLabel>Models</ComposerModelLabel>
								<ComposerModelGroup value={model} onValueChange={setModel}>
									{COMPOSER_MODELS.map((entry) => (
										<ComposerModelItem
											key={entry.value}
											value={entry.value}
											label={entry.name}
										/>
									))}
								</ComposerModelGroup>
								<ComposerEffort
									value={effort}
									onValueChange={setEffort}
									levels={COMPOSER_EFFORTS.length}
									format={(n) => COMPOSER_EFFORTS[n] ?? ""}
								/>
							</ComposerModelContent>
						</ComposerModelPicker>
						<Button
							type="button"
							variant="ghost"
							size="icon"
							aria-label="Start voice input"
							className="rounded-full"
						>
							<Icon d={COMPOSER_PATHS.mic} />
						</Button>
						{variant === "split" ? null : <ComposerSubmit />}
					</ComposerFooterEnd>
				</ComposerFooter>
			</Composer>
			<Lightbox
				images={images}
				open={viewer !== null}
				onOpenChange={(next) => {
					if (!next) setViewer(null);
				}}
				index={viewer ?? 0}
				onIndexChange={setViewer}
			>
				<LightboxContent>
					<LightboxToolbar>
						<LightboxPrevious />
						<LightboxCounter />
						<LightboxNext />
						<LightboxClose className="ms-auto" />
					</LightboxToolbar>
					<LightboxBody>
						<LightboxStage />
					</LightboxBody>
				</LightboxContent>
			</Lightbox>
			<p className="h-5 text-muted-foreground text-sm" aria-live="polite">
				{note}
			</p>
			<div className="flex flex-wrap justify-center gap-2">
				{COMPOSER_SUGGESTIONS.map((text) => (
					<Button
						key={text}
						type="button"
						variant="outline"
						size="sm"
						roundness="full"
						onClick={() => setValue(text)}
					>
						{text}
					</Button>
				))}
			</div>
		</div>
	);
}
