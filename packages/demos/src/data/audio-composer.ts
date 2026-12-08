import type { AudioVoice, Mention, ScriptLine } from "@baby-ui/react";

export const AUDIO_VOICES: AudioVoice[] = [
	{ id: "ava", name: "Ava", hint: "Warm, mid-range host" },
	{ id: "leo", name: "Leo", hint: "Bright, quick guest" },
	{
		id: "mara",
		name: "Mara",
		hint: "Calm narrator",
		colors: ["#8b6fd6", "#e9e2ff", "#2c2154"],
	},
];

type AudioModel = { value: string; name: string };

export const AUDIO_MODELS: [AudioModel, ...AudioModel[]] = [
	{ value: "eleven-v3", name: "Eleven v3" },
	{ value: "sonic-2", name: "Sonic 2" },
	{ value: "gpt-4o-mini-tts", name: "GPT-4o mini TTS" },
];

// A cue inside the text at its offset, as MentionInput reports it.
const cue = (text: string, id: string): Mention => {
	const label = `${id}]`;
	const start = text.indexOf(`[${label}`);
	return { kind: "delivery", char: "[", id, label, start, end: start + label.length + 1 };
};

const line = (
	id: string,
	voice: string,
	text: string,
	cues: string[] = [],
): ScriptLine => ({
	id,
	voice,
	text,
	tags: cues.map((tag) => cue(text, tag)),
});

/** A podcast cold open: two voices, a laugh and a pause. */
export const AUDIO_SCRIPT: ScriptLine[] = [
	line(
		"l1",
		"ava",
		"Welcome back to Shipping Notes. Today we're talking about agents that design.",
	),
	line(
		"l2",
		"leo",
		"[laughs] Glad to be here. Honestly, I've been waiting for this one.",
		["laughs"],
	),
	line("l3", "ava", "So what changed this year? [pause] Take your time.", ["pause"]),
];
