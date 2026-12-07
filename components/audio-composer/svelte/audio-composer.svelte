<script lang="ts">
import type { ComponentProps, Snippet } from "svelte";
import Composer from "../../composer/svelte/composer.svelte";
import {
	type AudioVoice,
	DELIVERY_TAGS,
	type DeliveryTag,
	nextVoice,
	type ScriptLine,
	SPEEDS,
} from "../script";
import type { AudioComposerVariant } from "../variants";
import { setAudioComposer } from "./context";

/** Composer for voice agents: a script of lines, each with its speaker and delivery cues. */
let {
	voices,
	lines = $bindable([{ id: "line-1", voice: voices[0]?.id ?? "", text: "", tags: [] }]),
	onLinesChange,
	tags = DELIVERY_TAGS,
	speed = $bindable(1),
	onSpeedChange,
	speeds = SPEEDS,
	playing,
	onPreview,
	onStopPreview,
	onGenerate,
	status = "idle",
	variant = "framed",
	children,
	...rest
}: Omit<
	ComponentProps<typeof Composer>,
	"onSubmit" | "variant" | "value" | "onValueChange"
> & {
	/** Who can read a line; a new line goes to whoever did not speak last. */
	voices: AudioVoice[];
	/** The script; bindable. */
	lines?: ScriptLine[];
	onLinesChange?: (lines: ScriptLine[]) => void;
	/** Cues typed with `[`. Defaults to laughs, whispers, excited, sighs and pause. */
	tags?: DeliveryTag[];
	/** Bindable. */
	speed?: number;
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
	children?: Snippet;
} = $props();

const busy = $derived(
	status === "sending" || status === "thinking" || status === "streaming",
);

setAudioComposer({
	get lines() {
		return lines;
	},
	set lines(next) {
		lines = next;
		onLinesChange?.(next);
	},
	get voices() {
		return voices;
	},
	get tags() {
		return tags;
	},
	get speed() {
		return speed;
	},
	set speed(next) {
		speed = next;
		onSpeedChange?.(next);
	},
	get speeds() {
		return speeds;
	},
	get busy() {
		return busy;
	},
	get variant() {
		return variant;
	},
	get playing() {
		return playing;
	},
	get onPreview() {
		return onPreview;
	},
	get onStopPreview() {
		return onStopPreview;
	},
	newLine: (after) => ({
		id: crypto.randomUUID(),
		voice: nextVoice(lines, voices, after),
		text: "",
		tags: [],
	}),
});
</script>

<!-- The script's words are Composer's value, so Generate wakes once a line has text. -->
<Composer
	{...rest}
	data-audio-composer=""
	value={lines.map((line) => line.text).join("\n")}
	clearOnSubmit={false}
	{status}
	{variant}
	onSubmit={() => onGenerate?.(lines.filter((line) => line.text.trim()), { speed })}
>
	{@render children?.()}
</Composer>
