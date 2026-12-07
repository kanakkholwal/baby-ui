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
	type ImageReference,
	imageReferenceTrigger,
} from "@baby-ui/components/react/image-composer";
import { useState } from "react";

const ROLES = [
	{ value: "product", label: "Product", hint: "Render this exact item" },
	{ value: "brand", label: "Brand", hint: "Colours and type from the kit" },
	{ value: "mood", label: "Mood", hint: "Lighting and atmosphere" },
];

const ASPECTS = [
	{ value: "a4", label: "A4 poster", ratio: 210 / 297 },
	{ value: "1:1", label: "Feed post", ratio: 1 },
	{ value: "1.91:1", label: "Link preview", ratio: 1.91 },
];

const REFERENCES: ImageReference[] = [
	{
		id: "shot",
		src: "/demos/charts-light.png",
		alt: "Analytics dashboard",
		role: "product",
	},
	{ id: "kit", src: "/demos/payments-light.png", alt: "Payments screen", role: "brand" },
];

export default function ImageComposerBrandKit() {
	const [references, setReferences] = useState(REFERENCES);
	return (
		<ImageComposer
			className="w-full max-w-xl"
			roles={ROLES}
			aspects={ASPECTS}
			counts={[1, 3, 6]}
			references={references}
			onReferencesChange={setReferences}
			defaultValue="Poster for the analytics launch, product centred, bold headline space at the top"
		>
			<ImageComposerReferences>
				{references.map((reference) => (
					<ImageComposerReference key={reference.id} reference={reference} />
				))}
			</ImageComposerReferences>
			<ComposerContent triggers={[imageReferenceTrigger(references, ROLES)]} />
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
