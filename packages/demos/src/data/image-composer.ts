import type { ImageReference } from "@baby-ui/react";
import { PRODUCT_SHOTS } from "./media";

/** An app-marketing job: the product shot to keep, and one to borrow colours from. */
export const IMAGE_REFERENCES: ImageReference[] = [
	{
		id: "inbox",
		src: PRODUCT_SHOTS.inbox.light,
		alt: "Inbox screenshot",
		role: "subject",
	},
	{
		id: "payments",
		src: PRODUCT_SHOTS.payments.light,
		alt: "Payments screenshot",
		role: "palette",
	},
];

export const IMAGE_PROMPT =
	"Launch hero: the inbox on a laptop tilted on warm linen, soft morning light, shallow depth of field";

type ImageModel = { value: string; name: string };

export const IMAGE_MODELS: [ImageModel, ...ImageModel[]] = [
	{ value: "flux-1-1-pro", name: "Flux 1.1 Pro" },
	{ value: "imagen-4", name: "Imagen 4" },
	{ value: "gpt-image-1", name: "GPT Image 1" },
];
