<script lang="ts">
import { IconArrowUpRight } from "@baby-ui/icons";
import type { Product } from "#lib/products.js";

let { product }: { product: Product } = $props();
</script>

<aside aria-label="More from Nexonauts" class="rounded-panel bg-card p-1">
	<div
		class="grid h-20 place-items-center rounded-card bg-background text-foreground"
	>
		<span class="flex items-center gap-2">
			<span class="text-heading">{product.name}</span>
			<span
				class="rounded-md bg-muted px-1.5 py-0.5 font-medium text-2xs text-muted-foreground"
			>
				{product.tag}
			</span>
		</span>
	</div>
	<div class="px-2 pt-2 pb-2">
		<p class="font-medium text-foreground text-sm">{product.headline}</p>
		<p class="mt-1 text-muted-foreground text-xs leading-relaxed">{product.blurb}</p>
		<a
			href={product.href}
			target="_blank"
			rel="noreferrer"
			class="mt-3 inline-flex h-8 w-full items-center justify-center gap-1 rounded-control bg-background font-medium text-foreground text-xs transition-colors hover:bg-foreground/[0.06]"
		>
			Explore {product.name}
			<IconArrowUpRight size={13} />
		</a>
		<p class="mt-2 text-2xs text-muted-foreground">From nexonauts.com</p>
	</div>
</aside>
