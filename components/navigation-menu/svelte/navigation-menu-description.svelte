<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { navigationMenu } from "../variants";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span data-slot="navigation-menu-description" class={cn(navigationMenu().description(), classProp)} {...rest}>
	{@render children?.()}
</span>
