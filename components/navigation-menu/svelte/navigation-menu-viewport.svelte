<script lang="ts">
import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
import { cn } from "../../lib/cn";
import {
	type NavigationMenuMotion,
	type NavigationMenuVariant,
	navigationMenu,
} from "../variants";

let {
	ref = $bindable(null),
	variant = "default",
	motion = "flip",
	class: classProp,
	...rest
}: NavigationMenuPrimitive.ViewportProps & {
	variant?: NavigationMenuVariant;
	motion?: NavigationMenuMotion;
} = $props();

const s = $derived(navigationMenu({ variant, motion }));
</script>

<!-- shadcn-svelte's geometry: bits-ui measures the content without its padding, hence the spacing var.
     bits-ui has no side attribute and always opens below, so the tilt is fixed. -->
<div class="absolute start-0 top-full isolate z-50 flex justify-center">
	<NavigationMenuPrimitive.Viewport
		bind:ref
		data-slot="navigation-menu-viewport"
		class={cn(
			"relative mt-1.5 w-full origin-top [--nav-menu-tilt-x:-20deg]",
			s.viewport(),
			s.popupMotion(),
			"transition-[width,height] duration-(--duration-slow) ease-(--ease-ui-out) motion-reduce:transition-none",
			"h-[calc(var(--bits-navigation-menu-viewport-height)+var(--navigation-menu-spacing))] md:w-[calc(var(--bits-navigation-menu-viewport-width)+var(--navigation-menu-spacing))]",
			classProp,
		)}
		{...rest}
	/>
</div>
