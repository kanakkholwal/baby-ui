import { createContext } from "svelte";
import type { RimLightBox } from "../geometry";

export type RimLightContext = {
	readonly box: RimLightBox;
	readonly rx: number;
	readonly corner: number;
	readonly active: boolean;
};

export const [getRimLight, setRimLight] = createContext<RimLightContext>();
