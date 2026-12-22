<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { navigationMenu } from "../variants";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span data-slot="navigation-menu-title" class={cn(navigationMenu().title(), classProp)} {...rest}>
	{@render children?.()}
</span>
