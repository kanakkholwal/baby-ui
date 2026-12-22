import { getContext, setContext } from "svelte";
import type { ContactSectionStatus, contactSection } from "../variants";

/** What ContactSection shares with its parts; getters so it stays reactive. */
export interface ContactSectionState {
	readonly titleId: string;
	readonly formTitleId: string;
	readonly styles: ReturnType<typeof contactSection>;
	readonly value: string | null;
	readonly selectable: boolean;
	readonly status: ContactSectionStatus;
	setValue(value: string | null): void;
}

const KEY = Symbol("contact-section");

export const setContactSection = (state: ContactSectionState) => setContext(KEY, state);
export function contactSectionState(): ContactSectionState {
	const state = getContext<ContactSectionState | undefined>(KEY);
	if (!state)
		throw new Error("ContactSection parts must be rendered inside a ContactSection.");
	return state;
}

const CHANNEL = Symbol("contact-section-channel");

/** Ties the stretched radio's accessible name to the channel's own title. */
export const setChannelTitleId = (id: string) => setContext(CHANNEL, id);
export const channelTitleId = () => getContext<string | undefined>(CHANNEL);
