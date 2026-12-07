import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
} from "@baby-ui/components/react/composer";
import {
	ImageComposer,
	ImageComposerAddReference,
	ImageComposerAspect,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
} from "@baby-ui/components/react/image-composer";
import { useState } from "react";

export default function ImageComposerChatTurn() {
	const [references, setReferences] = useState<ImageReference[]>([]);
	return (
		<ImageComposer
			variant="plain"
			className="w-full max-w-lg"
			references={references}
			onReferencesChange={setReferences}
			onAddReferences={(files) =>
				setReferences([
					...references,
					...files.map((file) => ({
						id: `${file.name}-${file.lastModified}`,
						src: URL.createObjectURL(file),
						alt: file.name,
						role: "subject",
					})),
				])
			}
		>
			<ImageComposerReferences>
				{references.map((reference) => (
					<ImageComposerReference key={reference.id} reference={reference} />
				))}
				<ImageComposerAddReference />
			</ImageComposerReferences>
			<ComposerContent placeholder="Ask for a picture…" />
			<ComposerFooter>
				<ComposerFooterStart>
					<ImageComposerAspect />
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerSubmit sendLabel="Generate" />
				</ComposerFooterEnd>
			</ComposerFooter>
		</ImageComposer>
	);
}
