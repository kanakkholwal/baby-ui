<script lang="ts">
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
} from "@baby-ui/svelte";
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

let {
	send,
	status: forced,
	variant,
}: {
	send?: (text: string) => void;
	status?: ComposerStatus;
	variant?: ComposerVariant;
} = $props();

// The reply arc the demo plays after a send; the component only renders the status it is given.
const SCRIPT: [ComposerStatus, number][] = [
	["sending", 700],
	["thinking", 1600],
	["streaming", 2200],
];

let value = $state("");
let files = $state<ComposerAttachmentData[]>(COMPOSER_ATTACHMENTS);
let mode = $state("Bypass all");
let model = $state("gpt-5-6-mini");
let effort = $state(2);
let status = $state<ComposerStatus>("idle");
let viewerOpen = $state(false);
let viewerIndex = $state(0);
let note = $state("");
const images = $derived(
	files.flatMap((file) => (file.src ? [{ src: file.src, alt: file.name }] : [])),
);
let timers: number[] = [];
let picks = 0;
const permission = $derived(
	COMPOSER_PERMISSIONS.find((entry) => entry.name === mode) ?? COMPOSER_PERMISSIONS[0],
);

// Uploads land one at a time: the first file still climbing advances, the rest wait.
const uploading = $derived(files.some((file) => file.progress !== undefined));
$effect(() => {
	if (!uploading) return;
	const tick = window.setInterval(() => {
		const index = files.findIndex((file) => file.progress !== undefined);
		if (index < 0) return;
		files = files.map((file, i) => {
			if (i !== index) return file;
			const next = (file.progress ?? 0) + 12;
			return { ...file, progress: next >= 100 ? undefined : next };
		});
	}, 120);
	return () => window.clearInterval(tick);
});

function clear() {
	for (const id of timers) window.clearTimeout(id);
	timers = [];
}
$effect(() => clear);

function play() {
	clear();
	let at = 0;
	for (const [step, ms] of SCRIPT) {
		timers.push(window.setTimeout(() => (status = step), at));
		at += ms;
	}
	timers.push(window.setTimeout(() => (status = "idle"), at));
}

function paste(picked: File[]) {
	files = [
		...files,
		...picked.map((file, i) => ({
			id: `paste-${Date.now()}-${i}`,
			name: file.name || "Pasted image.png",
			kind: kindOf(file),
			src: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
			progress: 0,
		})),
	];
}

function attach() {
	const pick = COMPOSER_PICKS[picks % COMPOSER_PICKS.length];
	picks += 1;
	if (!pick) return;
	files = [...files, { ...pick, id: `pick-${picks}`, progress: 0 }];
}
</script>

{#snippet glyph(d: string, size?: string)}
	<svg class={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path {d} /></svg>
{/snippet}
<!-- Demo preview for a mention: the person or channel it names, from the sample data. -->
{#snippet mentionCard(mention: Mention)}
	<div class="flex items-center gap-2.5">
		<Avatar class="size-9">
			<AvatarFallback>{mention.kind === "person" ? initials(mention.label) : mention.char}</AvatarFallback>
		</Avatar>
		<div class="grid min-w-0">
			<span class="truncate font-medium text-sm">{mention.kind === "person" ? mention.label : `${mention.char}${mention.label}`}</span>
			<span class="truncate text-muted-foreground text-xs">
				{MENTION_PEOPLE.find((entry) => entry.id === mention.id)?.role ?? MENTION_CHANNELS.find((entry) => entry.id === mention.id)?.description ?? COMPOSER_COMMANDS[0]?.items.find((entry) => entry.id === mention.id)?.detail}
			</span>
		</div>
	</div>
{/snippet}
{#snippet modeIcon()}{@render glyph(permission?.icon ?? COMPOSER_PATHS.gauge)}{/snippet}

<div class="flex w-full flex-col items-center gap-5">
	<p class="text-balance text-center font-medium text-2xl text-foreground tracking-tight">What should we work on?</p>
	<Composer
		{variant}
		bind:value
		status={forced ?? status}
		onStop={() => {
			clear();
			status = "idle";
		}}
		onRetry={play}
		onAttach={paste}
		pasteFormat="markdown"
		onSubmit={(text) => {
			send?.(text);
			files = [];
			play();
		}}
	>
		<ComposerHeader>
			{#each files as file (file.id)}
				<ComposerAttachment
					attachment={file}
					onRemove={() => (files = files.filter((f) => f.id !== file.id))}
					onOpen={() => {
						if (!file.src) {
							note = `Previewing ${file.name}`;
							return;
						}
						viewerIndex = images.findIndex((image) => image.src === file.src);
						viewerOpen = true;
					}}
				/>
			{/each}
		</ComposerHeader>
		<ComposerContent placeholder="Hi, what do you need today? Try @, # or /" people={MENTION_PEOPLE} channels={MENTION_CHANNELS} triggers={COMPOSER_COMMANDS} {mentionCard} onMentionAdd={(m) => (note = `Notified ${m.label}`)} onMentionClick={(m) => (note = `Opened ${m.kind === "person" ? m.label : `${m.char}${m.label}`}`)}>
			{#if variant === "split"}<ComposerSubmit />{/if}
		</ComposerContent>
		<ComposerFooter>
			<ComposerFooterStart>
				<ComposerActions>
					<ComposerMenuLabel>Add</ComposerMenuLabel>
					<ComposerMenuItem onSelect={attach}>
						<ComposerMenuIcon>{@render glyph(COMPOSER_PATHS.clip)}</ComposerMenuIcon>
						<ComposerMenuTitle>Files and folders</ComposerMenuTitle>
					</ComposerMenuItem>
					<ComposerMenuItem>
						<ComposerMenuIcon>{@render glyph(COMPOSER_PATHS.goal)}</ComposerMenuIcon>
						<ComposerMenuTitle>Goal</ComposerMenuTitle>
						<ComposerMenuHint>Set a goal for faster results</ComposerMenuHint>
					</ComposerMenuItem>
					<ComposerMenuItem onSelect={() => (mode = "Plan mode")}>
						<ComposerMenuIcon>{@render glyph(COMPOSER_PATHS.plan)}</ComposerMenuIcon>
						<ComposerMenuTitle>Plan mode</ComposerMenuTitle>
						<ComposerMenuHint>Manage complex tasks</ComposerMenuHint>
					</ComposerMenuItem>
					<ComposerMenuLabel>Plugins</ComposerMenuLabel>
					{#each COMPOSER_PLUGINS as plugin (plugin.name)}
						<ComposerMenuItem>
							<ComposerMenuIcon>
								<span class="grid size-5 place-items-center rounded-md text-white {plugin.tone}">{@render glyph(plugin.icon, "size-3")}</span>
							</ComposerMenuIcon>
							<ComposerMenuTitle>{plugin.name}</ComposerMenuTitle>
							<ComposerMenuHint>{plugin.hint}</ComposerMenuHint>
						</ComposerMenuItem>
					{/each}
				</ComposerActions>
				<DropdownMenu>
					<DropdownMenuTrigger>
						{#snippet child({ props: trigger })}
							<ComposerMode icon={modeIcon} {...trigger}>{mode}</ComposerMode>
						{/snippet}
					</DropdownMenuTrigger>
					<DropdownMenuContent align="start" side="top" class="w-max min-w-64">
						<ComposerMenuLabel>
							Permissions
							<a href="#permissions">Learn more<span class="sr-only"> about permissions</span></a>
						</ComposerMenuLabel>
						{#each COMPOSER_PERMISSIONS as entry (entry.name)}
							<ComposerMenuItem active={entry.name === mode} onSelect={() => (mode = entry.name)}>
								<ComposerMenuIcon>{@render glyph(entry.icon)}</ComposerMenuIcon>
								<ComposerMenuText>
									<ComposerMenuTitle>{entry.name}</ComposerMenuTitle>
									<ComposerMenuHint>{entry.hint}</ComposerMenuHint>
								</ComposerMenuText>
							</ComposerMenuItem>
						{/each}
					</DropdownMenuContent>
				</DropdownMenu>
			</ComposerFooterStart>
			{#if variant === "split"}
				<ComposerFooterNote>Agents can make mistakes. Check important work.</ComposerFooterNote>
			{/if}
			<ComposerFooterEnd>
				<ComposerModelPicker>
					<ComposerModelTrigger>{COMPOSER_MODELS.find((entry) => entry.value === model)?.name}</ComposerModelTrigger>
					<ComposerModelContent>
						<ComposerModelLabel>Models</ComposerModelLabel>
						<ComposerModelGroup bind:value={model}>
							{#each COMPOSER_MODELS as entry (entry.value)}
								<ComposerModelItem value={entry.value} label={entry.name} />
							{/each}
						</ComposerModelGroup>
						<ComposerEffort bind:value={effort} levels={COMPOSER_EFFORTS.length} format={(n) => COMPOSER_EFFORTS[n] ?? ""} />
					</ComposerModelContent>
				</ComposerModelPicker>
				<Button type="button" variant="ghost" size="icon" aria-label="Start voice input" class="rounded-full">
					{@render glyph(COMPOSER_PATHS.mic)}
				</Button>
				{#if variant !== "split"}<ComposerSubmit />{/if}
			</ComposerFooterEnd>
		</ComposerFooter>
	</Composer>
	<Lightbox {images} bind:open={viewerOpen} bind:index={viewerIndex}>
		<LightboxContent>
			<LightboxToolbar>
				<LightboxPrevious />
				<LightboxCounter />
				<LightboxNext />
				<LightboxClose class="ms-auto" />
			</LightboxToolbar>
			<LightboxBody>
				<LightboxStage />
			</LightboxBody>
		</LightboxContent>
	</Lightbox>
	<p class="h-5 text-muted-foreground text-sm" aria-live="polite">{note}</p>
	<div class="flex flex-wrap justify-center gap-2">
		{#each COMPOSER_SUGGESTIONS as text (text)}
			<Button type="button" variant="outline" size="sm" roundness="full" onclick={() => (value = text)}>{text}</Button>
		{/each}
	</div>
</div>
