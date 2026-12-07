<script lang="ts">
import ComposerMenuHint from "../../composer/svelte/composer-menu-hint.svelte";
import ComposerMenuIcon from "../../composer/svelte/composer-menu-icon.svelte";
import ComposerMenuItem from "../../composer/svelte/composer-menu-item.svelte";
import ComposerMenuLabel from "../../composer/svelte/composer-menu-label.svelte";
import ComposerMenuText from "../../composer/svelte/composer-menu-text.svelte";
import ComposerMenuTitle from "../../composer/svelte/composer-menu-title.svelte";
import DropdownMenu from "../../dropdown-menu/svelte/dropdown-menu.svelte";
import DropdownMenuContent from "../../dropdown-menu/svelte/dropdown-menu-content.svelte";
import DropdownMenuTrigger from "../../dropdown-menu/svelte/dropdown-menu-trigger.svelte";
import { cn } from "../../lib/cn";
import MentionInput from "../../mention-input/svelte/mention-input.svelte";
import { deliveryTrigger, type ScriptLine } from "../script";
import { audioComposer } from "../variants";
import AudioComposerVoiceOrb from "./audio-composer-voice-orb.svelte";
import { getAudioComposer } from "./context";

/**
 * One line: who reads it, the words with `[` cues, a preview and remove. Enter starts the next
 * line, Backspace on an empty line removes it, and Ctrl or Cmd+Enter generates.
 */
let { line, class: classProp }: { line: ScriptLine; class?: string } = $props();

const ctx = getAudioComposer("AudioComposerLine");
const s = audioComposer();
let row = $state<HTMLLIElement>();
const index = $derived(ctx.lines.findIndex((entry) => entry.id === line.id));
const voice = $derived(ctx.voices.find((entry) => entry.id === line.voice));
const isPlaying = $derived(ctx.playing === line.id);

function update(patch: Partial<ScriptLine>) {
	ctx.lines = ctx.lines.map((entry) =>
		entry.id === line.id ? { ...entry, ...patch } : entry,
	);
}
// The list is read now: a removed row has left the DOM by the next frame.
function focusLine(id: string | undefined) {
	const list = row?.parentElement;
	requestAnimationFrame(() =>
		list?.querySelector<HTMLTextAreaElement>(`[data-line="${id}"] textarea`)?.focus(),
	);
}
function remove() {
	if (ctx.lines.length < 2) return;
	const neighbour = ctx.lines[index - 1]?.id ?? ctx.lines[index + 1]?.id;
	ctx.lines = ctx.lines.filter((entry) => entry.id !== line.id);
	focusLine(neighbour);
}
function onkeydown(event: KeyboardEvent) {
	if (event.isComposing) return;
	if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
		event.preventDefault();
		row?.closest("form")?.requestSubmit();
	} else if (event.key === "Backspace" && line.text === "" && ctx.lines.length > 1) {
		event.preventDefault();
		remove();
	}
}
</script>

<li bind:this={row} data-slot="audio-composer-line" data-line={line.id} class={cn(s.line(), classProp)}>
	<DropdownMenu>
		<DropdownMenuTrigger disabled={ctx.busy}>
			{#snippet child({ props })}
				<button type="button" {...props} aria-label="Voice: {voice?.name ?? 'none'}. Change" class={s.voice()}>
					<AudioComposerVoiceOrb voice={line.voice} speaking={isPlaying} />
					<span class={s.voiceName()}>{voice?.name}</span>
				</button>
			{/snippet}
		</DropdownMenuTrigger>
		<DropdownMenuContent side="right" align="start" class="w-max min-w-40">
			<ComposerMenuLabel>Read by</ComposerMenuLabel>
			{#each ctx.voices as entry (entry.id)}
				<ComposerMenuItem active={entry.id === line.voice} onSelect={() => update({ voice: entry.id })}>
					<ComposerMenuIcon>
						<AudioComposerVoiceOrb voice={entry.id} class="size-4" />
					</ComposerMenuIcon>
					<ComposerMenuText>
						<ComposerMenuTitle>{entry.name}</ComposerMenuTitle>
						{#if entry.hint}<ComposerMenuHint>{entry.hint}</ComposerMenuHint>{/if}
					</ComposerMenuText>
				</ComposerMenuItem>
			{/each}
		</DropdownMenuContent>
	</DropdownMenu>
	<!-- svelte-ignore a11y_no_static_element_interactions -- listens for keys bubbling from the field -->
	<div class={s.text()} {onkeydown}>
		<MentionInput
			variant="ghost"
			class="[--mi-px:--spacing(1)] [--mi-py:--spacing(1)]"
			minRows={1}
			maxRows={6}
			disabled={ctx.busy}
			aria-label="Line {index + 1}, read by {voice?.name ?? 'nobody'}"
			placeholder={index === 0 ? "Write a line; type [ for a cue" : "Next line"}
			triggers={[deliveryTrigger(ctx.tags)]}
			value={{ text: line.text, mentions: line.tags }}
			onValueChange={(next) => update({ text: next.text, tags: next.mentions })}
			submitOnEnter
			onSubmit={() => {
				const added = ctx.newLine(index);
				ctx.lines = [...ctx.lines.slice(0, index + 1), added, ...ctx.lines.slice(index + 1)];
				focusLine(added.id);
			}}
		/>
	</div>
	<span class={s.actions()}>
		{#if ctx.onPreview}
			<button
				type="button"
				disabled={!line.text.trim()}
				aria-label={isPlaying ? `Stop line ${index + 1}` : `Play line ${index + 1}`}
				aria-pressed={isPlaying}
				class={cn(s.action(), isPlaying && s.playing())}
				onclick={() => (isPlaying ? ctx.onStopPreview?.() : ctx.onPreview?.(line))}
			>
				{#if isPlaying}
					<span aria-hidden="true" data-motion="explanatory" class={s.bars()}><span class={s.bar()}></span><span class={s.bar()}></span><span class={s.bar()}></span></span>
				{:else}
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
						><path d="M8 5.5v13l10.5-6.5L8 5.5Z" /></svg
					>
				{/if}
			</button>
		{/if}
		{#if ctx.lines.length > 1}
			<button type="button" disabled={ctx.busy} aria-label="Remove line {index + 1}" class={cn(s.action(), s.remove())} onclick={remove}>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
					><path d="M18 6 6 18M6 6l12 12" /></svg
				>
			</button>
		{/if}
	</span>
</li>
