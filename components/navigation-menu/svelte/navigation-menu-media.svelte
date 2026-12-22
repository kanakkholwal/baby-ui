<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { navigationMenu } from "../variants";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div data-slot="navigation-menu-media" class={cn(navigationMenu().media(), classProp)} {...rest}>
	{@render children?.()}
</div>
