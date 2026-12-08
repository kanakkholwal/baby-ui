"use client";

import {
	AudioComposer,
	AudioComposerAddLine,
	AudioComposerLength,
	AudioComposerLine,
	AudioComposerScript,
	type AudioVoice,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
	type ScriptLine,
} from "@baby-ui/react";
import { useState } from "react";

export function Example({
	voices,
	generate,
}: {
	voices: AudioVoice[];
	generate: (lines: ScriptLine[], options: { speed: number }) => void;
}) {
	const [lines, setLines] = useState<ScriptLine[]>([
		{ id: "1", voice: voices[0]?.id ?? "", text: "", tags: [] },
	]);
	return (
		<AudioComposer
			voices={voices}
			lines={lines}
			onLinesChange={setLines}
			onGenerate={generate}
		>
			<AudioComposerScript>
				{lines.map((line) => (
					<AudioComposerLine key={line.id} line={line} />
				))}
			</AudioComposerScript>
			<ComposerFooter>
				<ComposerFooterStart>
					<AudioComposerAddLine />
					<AudioComposerLength />
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerSubmit sendLabel="Generate" />
				</ComposerFooterEnd>
			</ComposerFooter>
		</AudioComposer>
	);
}
