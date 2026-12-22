<script lang="ts">
import {
	NavigationMenu,
	NavigationMenuBody,
	NavigationMenuContent,
	NavigationMenuDescription,
	NavigationMenuFeature,
	NavigationMenuFooter,
	NavigationMenuGroup,
	NavigationMenuGroupLabel,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuMedia,
	type NavigationMenuMotion,
	type NavigationMenuSize,
	NavigationMenuTitle,
	NavigationMenuTrigger,
	type NavigationMenuVariant,
	navigationMenuTriggerStyle,
} from "@baby-ui/svelte";
import {
	NAV_MENU_DEVELOPERS,
	NAV_MENU_ICON,
	NAV_MENU_LINKS,
	NAV_MENU_PRODUCTS,
	NAV_MENU_SOLUTIONS,
	type NavMenuIcon,
} from "../data/navigation-menu";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(
	controlProps<{
		size?: NavigationMenuSize;
		variant?: NavigationMenuVariant;
		motion?: NavigationMenuMotion;
	}>(props),
);

const size = $derived(p.size ?? "default");
const products = NAV_MENU_PRODUCTS;
const solutions = NAV_MENU_SOLUTIONS;
const developers = NAV_MENU_DEVELOPERS;
const PANEL = "w-[min(34rem,calc(100vw-3rem))]";
</script>

{#snippet icon(paths: NavMenuIcon)}
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.75"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		{#each paths as d (d)}<path {d} />{/each}
	</svg>
{/snippet}

<div class="flex min-h-[30rem] w-full justify-center pt-2">
	<NavigationMenu variant={p.variant ?? "default"} motion={p.motion ?? "flip"}>
		<NavigationMenuList>
			<NavigationMenuItem value={products.label}>
				<NavigationMenuTrigger {size}>{products.label}</NavigationMenuTrigger>
				<NavigationMenuContent>
					<div class="grid gap-2 sm:grid-cols-2 {PANEL}">
						<NavigationMenuFeature>
							<NavigationMenuMedia>{@render icon(products.feature.icon)}</NavigationMenuMedia>
							<NavigationMenuTitle>{products.feature.title}</NavigationMenuTitle>
							<NavigationMenuDescription>{products.feature.description}</NavigationMenuDescription>
							<NavigationMenuLink variant="link" href={products.feature.cta.href} class="mt-2">
								{products.feature.cta.label}
								{@render icon(NAV_MENU_ICON.chevronRight)}
							</NavigationMenuLink>
						</NavigationMenuFeature>
						<ul class="grid content-start gap-1">
							{#each products.links as link (link.href)}
								<li>
									<NavigationMenuLink href={link.href}>
										<NavigationMenuTitle>{@render icon(link.icon)}{link.title}</NavigationMenuTitle>
										<NavigationMenuDescription>{link.description}</NavigationMenuDescription>
									</NavigationMenuLink>
								</li>
							{/each}
						</ul>
					</div>
				</NavigationMenuContent>
			</NavigationMenuItem>

			<NavigationMenuItem value={solutions.label}>
				<NavigationMenuTrigger {size}>{solutions.label}</NavigationMenuTrigger>
				<NavigationMenuContent>
					<NavigationMenuBody>
						<ul class="grid gap-1 sm:grid-cols-2 {PANEL}">
							{#each solutions.links as link (link.href)}
								<li>
									<NavigationMenuLink href={link.href}>
										<NavigationMenuTitle>{@render icon(link.icon)}{link.title}</NavigationMenuTitle>
										<NavigationMenuDescription>{link.description}</NavigationMenuDescription>
									</NavigationMenuLink>
								</li>
							{/each}
						</ul>
					</NavigationMenuBody>
					<NavigationMenuFooter>
						<NavigationMenuLink variant="link" href={solutions.footer.cta.href}>
							{solutions.footer.cta.label}
							{@render icon(NAV_MENU_ICON.arrowRight)}
						</NavigationMenuLink>
						<div class="flex flex-wrap gap-x-5 gap-y-1">
							{#each solutions.footer.links as link (link.href)}
								<NavigationMenuLink variant="ghost" href={link.href}>{link.label}</NavigationMenuLink>
							{/each}
						</div>
					</NavigationMenuFooter>
				</NavigationMenuContent>
			</NavigationMenuItem>

			<NavigationMenuItem value={developers.label}>
				<NavigationMenuTrigger {size}>{developers.label}</NavigationMenuTrigger>
				<NavigationMenuContent>
					<div class="grid w-[min(38rem,calc(100vw-3rem))] gap-2 sm:grid-cols-[1fr_1.15fr]">
						<ul class="grid content-start gap-1">
							{#each developers.links as link (link.href)}
								<li>
									<NavigationMenuLink href={link.href}>
										<NavigationMenuTitle>{@render icon(link.icon)}{link.title}</NavigationMenuTitle>
										<NavigationMenuDescription>{link.description}</NavigationMenuDescription>
									</NavigationMenuLink>
								</li>
							{/each}
						</ul>
						<NavigationMenuGroup>
							<NavigationMenuGroupLabel>{developers.group.label}</NavigationMenuGroupLabel>
							<ul class="grid grid-cols-2 gap-x-1">
								{#each developers.group.links as link (link.href)}
									<li>
										<NavigationMenuLink href={link.href}>
											<NavigationMenuTitle class="font-medium">{@render icon(link.icon)}{link.title}</NavigationMenuTitle>
										</NavigationMenuLink>
									</li>
								{/each}
							</ul>
						</NavigationMenuGroup>
					</div>
				</NavigationMenuContent>
			</NavigationMenuItem>

			{#each NAV_MENU_LINKS as link (link.href)}
				<NavigationMenuItem>
					<NavigationMenuLink href={link.href} class={navigationMenuTriggerStyle({ size })}>
						{link.label}
					</NavigationMenuLink>
				</NavigationMenuItem>
			{/each}
		</NavigationMenuList>
	</NavigationMenu>
</div>
