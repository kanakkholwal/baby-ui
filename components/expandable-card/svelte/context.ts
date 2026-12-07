import { getContext, setContext } from "svelte";
import type { ExpandableCardSize, ExpandableCardVariant } from "../variants";

export type ExpandableCardContext = {
	readonly variant: ExpandableCardVariant;
	readonly size: ExpandableCardSize;
};

const KEY = Symbol("expandable-card");

export function getExpandableCard(part: string) {
	const context = getContext<ExpandableCardContext | undefined>(KEY);
	if (!context) throw new Error(`${part} must be inside ExpandableCard`);
	return context;
}
export const setExpandableCard = (context: ExpandableCardContext) =>
	setContext(KEY, context);
