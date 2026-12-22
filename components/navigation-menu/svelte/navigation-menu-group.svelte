<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { navigationMenu } from "../variants";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div data-slot="navigation-menu-group" class={cn(navigationMenu().group(), classProp)} {...rest}>
	{@render children?.()}
</div>
