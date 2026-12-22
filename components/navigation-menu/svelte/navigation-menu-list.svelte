<script lang="ts">
import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
import { cn } from "../../lib/cn";
import { hoverPill } from "../../lib/hover-pill";
import { navigationMenu } from "../variants";

let {
	ref = $bindable(null),
	class: classProp,
	children,
	...rest
}: NavigationMenuPrimitive.ListProps = $props();

const styles = navigationMenu();
let pill = $state<HTMLLIElement>();
$effect(() => {
	if (ref && pill) return hoverPill(ref, pill);
});
</script>

<NavigationMenuPrimitive.List
	bind:ref
	data-slot="navigation-menu-list"
	class={cn(styles.list(), classProp)}
	{...rest}
>
	<li bind:this={pill} aria-hidden="true" data-slot="navigation-menu-pill" class={styles.pill()}></li>
	{@render children?.()}
</NavigationMenuPrimitive.List>
