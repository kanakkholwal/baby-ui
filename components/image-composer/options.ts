import type { Mention, MentionTriggerConfig } from "../mention-input/mention";

/** A picture the agent should draw from, and what it should take from it. */
export type ImageReference = {
	id: string;
	src: string;
	alt?: string;
	/** One of the composer's `roles`, such as "style" or "subject". */
	role: string;
	/** 0 to 100 while it uploads; leave it out once landed. */
	progress?: number;
};

export type ImageReferenceRole = { value: string; label: string; hint: string };

export type ImageAspect = {
	value: string;
	label: string;
	/** Width over height; draws the outline and tells the model what to render. */
	ratio: number;
};

/** What a generation asks for, handed to `onGenerate` with the prompt. */
export type ImageRequest = {
	references: ImageReference[];
	aspect: string;
	count: number;
	/** References named in the prompt with `@`, with their offsets. */
	mentions: Mention[];
};

export const IMAGE_REFERENCE_ROLES: ImageReferenceRole[] = [
	{ value: "style", label: "Style", hint: "Look, medium and finish" },
	{ value: "subject", label: "Subject", hint: "Keep this person or object" },
	{ value: "pose", label: "Pose", hint: "Composition and posture" },
	{ value: "palette", label: "Palette", hint: "Colours only" },
];

export const IMAGE_ASPECTS: ImageAspect[] = [
	{ value: "1:1", label: "Square", ratio: 1 },
	{ value: "4:5", label: "Portrait", ratio: 4 / 5 },
	{ value: "3:2", label: "Landscape", ratio: 3 / 2 },
	{ value: "16:9", label: "Wide", ratio: 16 / 9 },
	{ value: "9:16", label: "Story", ratio: 9 / 16 },
];

export const IMAGE_COUNTS = [1, 2, 4];

export const roleLabel = (roles: ImageReferenceRole[], value: string) =>
	roles.find((role) => role.value === value)?.label ?? value;

/** The outline's box inside a 16px square, so every shape reads at one height or width. */
export function aspectBox(ratio: number) {
	return ratio >= 1
		? { width: 16, height: Math.max(6, Math.round(16 / ratio)) }
		: { width: Math.max(6, Math.round(16 * ratio)), height: 16 };
}

/** Offers the references after `@` in ComposerContent, by role name with their thumbnails. */
export function imageReferenceTrigger(
	references: ImageReference[],
	roles: ImageReferenceRole[] = IMAGE_REFERENCE_ROLES,
): MentionTriggerConfig {
	const seen = new Map<string, number>();
	return {
		char: "@",
		kind: "reference",
		label: "References",
		spaces: true,
		display: "avatar",
		items: references.map((reference) => {
			const name = roleLabel(roles, reference.role);
			const nth = (seen.get(name) ?? 0) + 1;
			seen.set(name, nth);
			return {
				id: reference.id,
				label: nth > 1 ? `${name} ${nth}` : name,
				detail: reference.alt,
				avatar: reference.src,
			};
		}),
	};
}
