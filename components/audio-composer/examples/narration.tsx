import {
	AudioComposer,
	AudioComposerLength,
	AudioComposerLine,
	AudioComposerScript,
	AudioComposerSpeed,
	type ScriptLine,
} from "@baby-ui/components/react/audio-composer";
import {
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
} from "@baby-ui/components/react/composer";
import { useState } from "react";

const VOICES = [{ id: "mara", name: "Mara", hint: "Calm narrator" }];

export default function AudioComposerNarration() {
	const [lines, setLines] = useState<ScriptLine[]>([
		{
			id: "ad",
			voice: "mara",
			text: "Every morning starts somewhere. Ours starts with beans roasted the day before.",
			tags: [],
		},
	]);
	return (
		<AudioComposer
			variant="plain"
			className="w-full max-w-lg"
			voices={VOICES}
			lines={lines}
			onLinesChange={setLines}
			defaultSpeed={0.8}
		>
			<AudioComposerScript>
				{lines.map((line) => (
					<AudioComposerLine key={line.id} line={line} />
				))}
			</AudioComposerScript>
			<ComposerFooter>
				<ComposerFooterStart>
					<AudioComposerSpeed />
					<AudioComposerLength />
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerSubmit sendLabel="Generate" />
				</ComposerFooterEnd>
			</ComposerFooter>
		</AudioComposer>
	);
}
