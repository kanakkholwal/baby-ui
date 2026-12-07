import { getContext, type Snippet, setContext } from "svelte";
import type { CardDecision } from "../deck";

export type CardStackContext = {
	decide: (decision: CardDecision) => void;
	undo: () => void;
	readonly canDecide: boolean;
	readonly canUndo: boolean;
	readonly labels: { left: string; right: string };
	/** The root's glyphs, so default part content matches the stamps. */
	icon: Snippet<["x" | "check" | "undo"]>;
};

const KEY = Symbol("card-stack");

export function getCardStack(part: string) {
	const context = getContext<CardStackContext | undefined>(KEY);
	if (!context) throw new Error(`${part} must be inside CardStack`);
	return context;
}
export const setCardStack = (context: CardStackContext) => setContext(KEY, context);
