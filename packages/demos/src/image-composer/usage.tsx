import {
	ComposerContent,
	ComposerFooter,
	ComposerFooterStart,
	ComposerSubmit,
	ImageComposer,
	ImageComposerModel,
	ImageComposerShapes,
	ImageComposerTools,
} from "@baby-ui/react";

export function Example() {
	return (
		<ImageComposer onSubmit={(prompt, shape) => console.log(prompt, shape)}>
			<ComposerContent placeholder="Describe the picture you want" />
			<ComposerFooter>
				<ComposerFooterStart>
					<ImageComposerShapes />
				</ComposerFooterStart>
				<ImageComposerTools>
					<ImageComposerModel>SDXL Turbo</ImageComposerModel>
					<ComposerSubmit />
				</ImageComposerTools>
			</ComposerFooter>
		</ImageComposer>
	);
}
