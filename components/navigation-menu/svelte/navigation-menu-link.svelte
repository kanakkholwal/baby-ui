<script lang="ts">
import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
import { cn } from "../../lib/cn";
import { type NavigationMenuLinkVariant, navigationMenuLink } from "../variants";

let {
	ref = $bindable(null),
	variant,
	class: classProp,
	...rest
}: NavigationMenuPrimitive.LinkProps & { variant?: NavigationMenuLinkVariant } = $props();
</script>

<NavigationMenuPrimitive.Link
	bind:ref
	data-slot="navigation-menu-link"
	class={cn(navigationMenuLink({ variant }), classProp)}
	{...rest}
/>
