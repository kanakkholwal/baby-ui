import { getContext, setContext } from "svelte";
import type { ToolChipsStepStatus, toolChips } from "../variants";

/** What ToolChips shares with its parts; getters so it stays reactive. */
export interface ToolChipsState {
	readonly styles: ReturnType<typeof toolChips>;
	readonly value: string[];
	setValue(value: string[]): void;
}

const KEY = Symbol("tool-chips");
const STEP = Symbol("tool-chips-step");

export const setToolChips = (state: ToolChipsState) => setContext(KEY, state);
export function toolChipsState(part: string): ToolChipsState {
	const state = getContext<ToolChipsState | undefined>(KEY);
	if (!state) throw new Error(`${part} must be rendered inside ToolChips.`);
	return state;
}

export const setToolChipsStep = (step: { readonly status: ToolChipsStepStatus }) =>
	setContext(STEP, step);
export const toolChipsStep = () =>
	getContext<{ readonly status: ToolChipsStepStatus } | undefined>(STEP) ?? {
		status: "done",
	};
