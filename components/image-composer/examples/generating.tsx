import type { ComposerStatus } from "@baby-ui/components/react/composer";
import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
} from "@baby-ui/components/react/composer";
import {
	ImageComposer,
	ImageComposerAspect,
	ImageComposerCount,
	ImageComposerReference,
	ImageComposerReferences,
} from "@baby-ui/components/react/image-composer";
import { useState } from "react";

const REFERENCE = {
	id: "inbox",
	src: "/demos/mail2-light.png",
	alt: "Inbox screenshot",
	role: "subject",
};

export default function ImageComposerGenerating() {
	const [status, setStatus] = useState<ComposerStatus>("streaming");
	return (
		<ImageComposer
			className="w-full max-w-xl"
			status={status}
			onStop={() => setStatus("idle")}
			onGenerate={() => setStatus("streaming")}
			defaultReferences={[REFERENCE]}
			defaultValue="The inbox floating over a calm gradient, product photography"
		>
			<ImageComposerReferences>
				<ImageComposerReference reference={REFERENCE} />
			</ImageComposerReferences>
			<ComposerContent />
			<ComposerFooter>
				<ComposerFooterStart>
					<ImageComposerAspect />
					<ImageComposerCount />
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerSubmit sendLabel="Generate" />
				</ComposerFooterEnd>
			</ComposerFooter>
		</ImageComposer>
	);
}
