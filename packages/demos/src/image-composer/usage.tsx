"use client";

import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerSubmit,
	ImageComposer,
	ImageComposerAddReference,
	ImageComposerAspect,
	ImageComposerCount,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
	type ImageRequest,
} from "@baby-ui/react";
import { useState } from "react";

export function Example({
	upload,
	generate,
}: {
	upload: (files: File[]) => Promise<ImageReference[]>;
	generate: (prompt: string, request: ImageRequest) => void;
}) {
	const [references, setReferences] = useState<ImageReference[]>([]);
	return (
		<ImageComposer
			references={references}
			onReferencesChange={setReferences}
			onAddReferences={async (files) =>
				setReferences([...references, ...(await upload(files))])
			}
			onGenerate={generate}
		>
			<ImageComposerReferences>
				{references.map((reference) => (
					<ImageComposerReference key={reference.id} reference={reference} />
				))}
				<ImageComposerAddReference />
			</ImageComposerReferences>
			<ComposerContent placeholder="Describe the picture…" />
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
