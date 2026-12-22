"use client";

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
} from "@baby-ui/react";
import {
	NAV_MENU_DEVELOPERS,
	NAV_MENU_ICON,
	NAV_MENU_LINKS,
	NAV_MENU_PRODUCTS,
	NAV_MENU_SOLUTIONS,
	type NavMenuIcon,
} from "../data/navigation-menu";
import { controlProps } from "../data/preview-props";

function Icon({ paths }: { paths: NavMenuIcon }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.75"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			{paths.map((d) => (
				<path key={d} d={d} />
			))}
		</svg>
	);
}

const PANEL = "w-[min(34rem,calc(100vw-3rem))]";

export function NavigationMenuDemo({ props = {} }: { props?: Record<string, unknown> }) {
	const p = controlProps<{
		size?: NavigationMenuSize;
		variant?: NavigationMenuVariant;
		motion?: NavigationMenuMotion;
	}>(props);
	const size = p.size ?? "default";
	const products = NAV_MENU_PRODUCTS;
	const solutions = NAV_MENU_SOLUTIONS;
	const developers = NAV_MENU_DEVELOPERS;
	return (
		<div className="flex min-h-[30rem] w-full justify-center pt-2">
			<NavigationMenu variant={p.variant ?? "default"} motion={p.motion ?? "flip"}>
				<NavigationMenuList>
					<NavigationMenuItem value={products.label}>
						<NavigationMenuTrigger size={size}>{products.label}</NavigationMenuTrigger>
						<NavigationMenuContent>
							<div className={`grid gap-2 sm:grid-cols-2 ${PANEL}`}>
								<NavigationMenuFeature>
									<NavigationMenuMedia>
										<Icon paths={products.feature.icon} />
									</NavigationMenuMedia>
									<NavigationMenuTitle>{products.feature.title}</NavigationMenuTitle>
									<NavigationMenuDescription>
										{products.feature.description}
									</NavigationMenuDescription>
									<NavigationMenuLink
										variant="link"
										href={products.feature.cta.href}
										className="mt-2"
									>
										{products.feature.cta.label}
										<Icon paths={NAV_MENU_ICON.chevronRight} />
									</NavigationMenuLink>
								</NavigationMenuFeature>
								<ul className="grid content-start gap-1">
									{products.links.map((link) => (
										<li key={link.href}>
											<NavigationMenuLink href={link.href}>
												<NavigationMenuTitle>
													<Icon paths={link.icon} />
													{link.title}
												</NavigationMenuTitle>
												<NavigationMenuDescription>
													{link.description}
												</NavigationMenuDescription>
											</NavigationMenuLink>
										</li>
									))}
								</ul>
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>

					<NavigationMenuItem value={solutions.label}>
						<NavigationMenuTrigger size={size}>{solutions.label}</NavigationMenuTrigger>
						<NavigationMenuContent>
							<NavigationMenuBody>
								<ul className={`grid gap-1 sm:grid-cols-2 ${PANEL}`}>
									{solutions.links.map((link) => (
										<li key={link.href}>
											<NavigationMenuLink href={link.href}>
												<NavigationMenuTitle>
													<Icon paths={link.icon} />
													{link.title}
												</NavigationMenuTitle>
												<NavigationMenuDescription>
													{link.description}
												</NavigationMenuDescription>
											</NavigationMenuLink>
										</li>
									))}
								</ul>
							</NavigationMenuBody>
							<NavigationMenuFooter>
								<NavigationMenuLink variant="link" href={solutions.footer.cta.href}>
									{solutions.footer.cta.label}
									<Icon paths={NAV_MENU_ICON.arrowRight} />
								</NavigationMenuLink>
								<div className="flex flex-wrap gap-x-5 gap-y-1">
									{solutions.footer.links.map((link) => (
										<NavigationMenuLink key={link.href} variant="ghost" href={link.href}>
											{link.label}
										</NavigationMenuLink>
									))}
								</div>
							</NavigationMenuFooter>
						</NavigationMenuContent>
					</NavigationMenuItem>

					<NavigationMenuItem value={developers.label}>
						<NavigationMenuTrigger size={size}>{developers.label}</NavigationMenuTrigger>
						<NavigationMenuContent>
							<div className="grid w-[min(38rem,calc(100vw-3rem))] gap-2 sm:grid-cols-[1fr_1.15fr]">
								<ul className="grid content-start gap-1">
									{developers.links.map((link) => (
										<li key={link.href}>
											<NavigationMenuLink href={link.href}>
												<NavigationMenuTitle>
													<Icon paths={link.icon} />
													{link.title}
												</NavigationMenuTitle>
												<NavigationMenuDescription>
													{link.description}
												</NavigationMenuDescription>
											</NavigationMenuLink>
										</li>
									))}
								</ul>
								<NavigationMenuGroup>
									<NavigationMenuGroupLabel>
										{developers.group.label}
									</NavigationMenuGroupLabel>
									<ul className="grid grid-cols-2 gap-x-1">
										{developers.group.links.map((link) => (
											<li key={link.href}>
												<NavigationMenuLink href={link.href}>
													<NavigationMenuTitle className="font-medium">
														<Icon paths={link.icon} />
														{link.title}
													</NavigationMenuTitle>
												</NavigationMenuLink>
											</li>
										))}
									</ul>
								</NavigationMenuGroup>
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>

					{NAV_MENU_LINKS.map((link) => (
						<NavigationMenuItem key={link.href}>
							<NavigationMenuLink
								href={link.href}
								className={navigationMenuTriggerStyle({ size })}
							>
								{link.label}
							</NavigationMenuLink>
						</NavigationMenuItem>
					))}
				</NavigationMenuList>
			</NavigationMenu>
		</div>
	);
}
