<script lang="ts">
import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
import { cn } from "../../lib/cn";
import {
	type NavigationMenuMotion,
	type NavigationMenuVariant,
	navigationMenu,
} from "../variants";
import { setNavigationMenuStyle } from "./context";
import NavigationMenuViewport from "./navigation-menu-viewport.svelte";

let {
	ref = $bindable(null),
	value = $bindable(""),
	viewport = true,
	variant = "default",
	motion = "flip",
	class: classProp,
	children,
	...rest
}: NavigationMenuPrimitive.RootProps & {
	/** Render the shared panel that slides between triggers. */
	viewport?: boolean;
	variant?: NavigationMenuVariant;
	motion?: NavigationMenuMotion;
} = $props();

setNavigationMenuStyle(() => ({ variant, motion }));
</script>

<NavigationMenuPrimitive.Root
	bind:ref
	bind:value
	data-slot="navigation-menu"
	data-viewport={viewport}
	data-variant={variant}
	class={cn(navigationMenu().root(), classProp)}
	{...rest}
>
	{@render children?.()}
	{#if viewport}
		<NavigationMenuViewport {variant} {motion} />
	{/if}
</NavigationMenuPrimitive.Root>
