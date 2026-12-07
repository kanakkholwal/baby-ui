"use client";

import {
	ComposerContent,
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
	ImageComposer,
	ImageComposerAddReference,
	ImageComposerAspect,
	ImageComposerCount,
	ImageComposerReference,
	ImageComposerReferences,
	type ImageReference,
	imageReferenceTrigger,
} from "@baby-ui/react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { IMAGE_MODELS, IMAGE_PROMPT, IMAGE_REFERENCES } from "../data/image-composer";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

// The run the demo plays after Generate; the composer only renders the status it is given.
const SCRIPT: [ComposerStatus, number][] = [
	["sending", 500],
	["thinking", 1200],
	["streaming", 2400],
];

export function ImageComposerDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof ImageComposer>>(props);
	const [value, setValue] = useState(IMAGE_PROMPT);
	const [references, setReferences] = useState<ImageReference[]>(IMAGE_REFERENCES);
	const [model, setModel] = useState(IMAGE_MODELS[0].value);
	const [status, setStatus] = useState<ComposerStatus>("idle");
	const timers = useRef<number[]>([]);
	const clear = () => {
		for (const id of timers.current) clearTimeout(id);
		timers.current = [];
	};
	useEffect(() => clear, []);

	// Uploads climb one step at a time until every reference has landed.
	const uploading = references.some((entry) => entry.progress !== undefined);
	useEffect(() => {
		if (!uploading) return;
		const id = setTimeout(() => {
			setReferences((all) =>
				all.map((entry) =>
					entry.progress === undefined
						? entry
						: {
								...entry,
								progress: entry.progress >= 100 ? undefined : entry.progress + 25,
							},
				),
			);
		}, 260);
		return () => clearTimeout(id);
	}, [uploading, references]);

	const generate = () => {
		clear();
		let at = 0;
		for (const [next, ms] of SCRIPT) {
			timers.current.push(window.setTimeout(() => setStatus(next), at));
			at += ms;
		}
		timers.current.push(window.setTimeout(() => setStatus("idle"), at));
	};

	return (
		<ImageComposer
			className="w-full max-w-xl"
			value={value}
			onValueChange={setValue}
			references={references}
			onReferencesChange={setReferences}
			onAddReferences={(files) =>
				setReferences((all) => [
					...all,
					...files.map((file, index) => ({
						id: `${file.name}-${Date.now()}-${index}`,
						src: URL.createObjectURL(file),
						alt: file.name,
						role: "style",
						progress: 0,
					})),
				])
			}
			defaultAspect="16:9"
			defaultCount={4}
			status={status}
			onGenerate={generate}
			onStop={() => {
				clear();
				setStatus("idle");
			}}
			variant={p.variant}
		>
			<ImageComposerReferences>
				{references.map((reference) => (
					<ImageComposerReference key={reference.id} reference={reference} />
				))}
				<ImageComposerAddReference />
			</ImageComposerReferences>
			<ComposerContent
				placeholder="Describe the picture; type @ to point at a reference"
				label="Image prompt"
				triggers={[imageReferenceTrigger(references)]}
			/>
			<ComposerFooter>
				<ComposerFooterStart>
					<ImageComposerAspect />
					<ImageComposerCount />
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerModelPicker>
						<ComposerModelTrigger>
							{IMAGE_MODELS.find((entry) => entry.value === model)?.name}
						</ComposerModelTrigger>
						<ComposerModelContent>
							<ComposerModelLabel>Image models</ComposerModelLabel>
							<ComposerModelGroup value={model} onValueChange={setModel}>
								{IMAGE_MODELS.map((entry) => (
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
		</ImageComposer>
	);
}
