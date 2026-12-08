import type { Mention, MentionTriggerConfig } from "../mention-input/mention";
import type { OrbColors } from "../voice-orb/renderer";
import { VOICE_ORB_PALETTES } from "../voice-orb/variants";

/** Someone who can read a line; `colors` tints their orb, else they take Voice Orb's palettes in turn. */
export type AudioVoice = { id: string; name: string; hint?: string; colors?: OrbColors };

const ORB_PALETTES = Object.values(VOICE_ORB_PALETTES);

/** The orb pigment for a voice, as CSS custom properties. */
export function voiceOrbStyle(voices: AudioVoice[], id: string) {
	const index = Math.max(
		0,
		voices.findIndex((voice) => voice.id === id),
	);
	const [base, light, dark] =
		voices[index]?.colors ??
		ORB_PALETTES[index % ORB_PALETTES.length] ??
		VOICE_ORB_PALETTES.ember;
	return { "--orb-base": base, "--orb-light": light, "--orb-dark": dark };
}

/** One line of the script: who says it, the words, and the delivery tags inside them. */
export type ScriptLine = { id: string; voice: string; text: string; tags: Mention[] };

/** A cue the voice model acts out, typed with `[`. */
export type DeliveryTag = { id: string; label: string; hint?: string; seconds?: number };

export const DELIVERY_TAGS: DeliveryTag[] = [
	{ id: "laughs", label: "laughs", hint: "A short laugh" },
	{ id: "whispers", label: "whispers", hint: "Quiet and close" },
	{ id: "excited", label: "excited", hint: "Faster, brighter" },
	{ id: "sighs", label: "sighs", hint: "A breath out" },
	{ id: "pause", label: "pause", hint: "One second of quiet", seconds: 1 },
];

export const SPEEDS = [0.8, 1, 1.2, 1.5];

/** The `[` trigger for MentionInput; labels close the bracket so a tag reads `[laughs]`. */
export function deliveryTrigger(tags: DeliveryTag[]): MentionTriggerConfig {
	return {
		char: "[",
		kind: "delivery",
		label: "Delivery",
		display: "symbol",
		items: tags.map((tag) => ({ id: tag.id, label: `${tag.label}]`, detail: tag.hint })),
	};
}

// Measured narration pace: about 2.6 spoken words a second at 1x, before tags.
const WORDS_PER_SECOND = 2.6;

/** Seconds the script will run at `speed`: spoken words plus the time tags such as a pause add. */
export function scriptSeconds(lines: ScriptLine[], speed: number, tags: DeliveryTag[]) {
	let seconds = 0;
	for (const line of lines) {
		const spoken = line.tags.reduce(
			(text, tag) => text.replace(`${tag.char}${tag.label}`, " "),
			line.text,
		);
		const words = spoken.trim() ? spoken.trim().split(/\s+/).length : 0;
		seconds += words / (WORDS_PER_SECOND * speed);
		for (const tag of line.tags)
			seconds += tags.find((entry) => entry.id === tag.id)?.seconds ?? 0;
	}
	return seconds;
}

/** 0:08, 1:42. */
export function formatClock(seconds: number) {
	const whole = Math.round(seconds);
	return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/** The next speaker for a new line: whoever did not speak last, so a dialogue alternates. */
export function nextVoice(lines: ScriptLine[], voices: AudioVoice[], after?: number) {
	const last = lines[after ?? lines.length - 1]?.voice;
	return voices.find((voice) => voice.id !== last)?.id ?? voices[0]?.id ?? "";
}
