import { getContext, setContext } from "svelte";
import type { NavigationMenuMotion, NavigationMenuVariant } from "../variants";

export type NavigationMenuStyle = {
	variant: NavigationMenuVariant;
	motion: NavigationMenuMotion;
};

const STYLE = Symbol("navigation-menu-style");
const FALLBACK: NavigationMenuStyle = { variant: "default", motion: "flip" };

export const setNavigationMenuStyle = (style: () => NavigationMenuStyle) =>
	setContext(STYLE, style);

export const getNavigationMenuStyle = () =>
	getContext<() => NavigationMenuStyle>(STYLE) ?? (() => FALLBACK);
