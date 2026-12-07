"use client";

import {
	AudioComposer,
	AudioComposerAddLine,
	AudioComposerLength,
	AudioComposerLine,
	AudioComposerScript,
	AudioComposerSpeed,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerModelContent,
	ComposerModelGroup,
	ComposerModelItem,
	ComposerModelLabel,
	ComposerModelPicker,
	ComposerModelTrigger,
	type ComposerStatus,
	ComposerSubmit,
	type ScriptLine,
} from "@baby-ui/react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { AUDIO_MODELS, AUDIO_SCRIPT, AUDIO_VOICES } from "../data/audio-composer";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

// The run the demo plays after Generate; the composer only renders the status it is given.
const SCRIPT: [ComposerStatus, number][] = [
	["sending", 400],
	["thinking", 900],
	["streaming", 2200],
];

export function AudioComposerDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof AudioComposer>>(props);
	const [lines, setLines] = useState<ScriptLine[]>(AUDIO_SCRIPT);
	const [model, setModel] = useState(AUDIO_MODELS[0].value);
	const [status, setStatus] = useState<ComposerStatus>("idle");
	const [playing, setPlaying] = useState<string>();
	const timers = useRef<number[]>([]);
	const clear = () => {
		for (const id of timers.current) clearTimeout(id);
		timers.current = [];
	};
	useEffect(() => clear, []);

	// A preview lasts about as long as the line would read.
	useEffect(() => {
		if (!playing) return;
		const words =
			lines.find((line) => line.id === playing)?.text.split(/\s+/).length ?? 0;
		const id = setTimeout(() => setPlaying(undefined), Math.max(1200, words * 380));
		return () => clearTimeout(id);
	}, [playing, lines]);

	const generate = () => {
		clear();
		setPlaying(undefined);
		let at = 0;
		for (const [next, ms] of SCRIPT) {
			timers.current.push(window.setTimeout(() => setStatus(next), at));
			at += ms;
		}
		timers.current.push(window.setTimeout(() => setStatus("idle"), at));
	};

	return (
		<AudioComposer
			className="w-full max-w-xl"
			voices={AUDIO_VOICES}
			lines={lines}
			onLinesChange={setLines}
			playing={playing}
			onPreview={(line) => setPlaying(line.id)}
			onStopPreview={() => setPlaying(undefined)}
			status={status}
			onGenerate={generate}
			onStop={() => {
				clear();
				setStatus("idle");
			}}
			variant={p.variant}
		>
			<AudioComposerScript>
				{lines.map((line) => (
					<AudioComposerLine key={line.id} line={line} />
				))}
			</AudioComposerScript>
			<ComposerFooter>
				<ComposerFooterStart>
					<AudioComposerAddLine />
					<AudioComposerSpeed />
					<AudioComposerLength />
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerModelPicker>
						<ComposerModelTrigger>
							{AUDIO_MODELS.find((entry) => entry.value === model)?.name}
						</ComposerModelTrigger>
						<ComposerModelContent>
							<ComposerModelLabel>Voice models</ComposerModelLabel>
							<ComposerModelGroup value={model} onValueChange={setModel}>
								{AUDIO_MODELS.map((entry) => (
									<ComposerModelItem
										key={entry.value}
										value={entry.value}
										label={entry.name}
									/>
								))}
							</ComposerModelGroup>
						</ComposerModelContent>
					</ComposerModelPicker>
					<ComposerSubmit sendLabel="Generate" />
				</ComposerFooterEnd>
			</ComposerFooter>
		</AudioComposer>
	);
}
