import { createContext } from "svelte";
import type { ImageAspect, ImageReference, ImageReferenceRole } from "../options";
import type { ImageComposerVariant } from "../variants";

export type ImageComposerContext = {
	references: ImageReference[];
	readonly roles: ImageReferenceRole[];
	readonly onAddReferences: ((files: File[]) => void) | undefined;
	aspect: string;
	readonly aspects: ImageAspect[];
	count: number;
	readonly counts: number[];
	readonly busy: boolean;
	readonly variant: ImageComposerVariant;
};

export const [getImageComposerContext, setImageComposer] =
	createContext<ImageComposerContext>();

export function getImageComposer(part: string): ImageComposerContext {
	const context = getImageComposerContext();
	if (!context) throw new Error(`${part} must be inside ImageComposer`);
	return context;
}
