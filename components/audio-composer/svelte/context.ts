import { createContext } from "svelte";
import type { AudioVoice, DeliveryTag, ScriptLine } from "../script";
import type { AudioComposerVariant } from "../variants";

export type AudioComposerContext = {
	lines: ScriptLine[];
	readonly voices: AudioVoice[];
	readonly tags: DeliveryTag[];
	speed: number;
	readonly speeds: number[];
	readonly busy: boolean;
	readonly variant: AudioComposerVariant;
	readonly playing: string | undefined;
	readonly onPreview: ((line: ScriptLine) => void) | undefined;
	readonly onStopPreview: (() => void) | undefined;
	newLine: (after?: number) => ScriptLine;
};

export const [getAudioComposerContext, setAudioComposer] =
	createContext<AudioComposerContext>();

export function getAudioComposer(part: string): AudioComposerContext {
	const context = getAudioComposerContext();
	if (!context) throw new Error(`${part} must be inside AudioComposer`);
	return context;
}
