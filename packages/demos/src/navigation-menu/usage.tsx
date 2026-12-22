"use client";

import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuDescription,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTitle,
	NavigationMenuTrigger,
} from "@baby-ui/react";

export function Example() {
	return (
		<NavigationMenu>
			<NavigationMenuList>
				<NavigationMenuItem value="product">
					<NavigationMenuTrigger>Product</NavigationMenuTrigger>
					<NavigationMenuContent>
						<NavigationMenuLink href="/analytics">
							<NavigationMenuTitle>Analytics</NavigationMenuTitle>
							<NavigationMenuDescription>
								Dashboards built on your events.
							</NavigationMenuDescription>
						</NavigationMenuLink>
						<NavigationMenuLink href="/alerts">
							<NavigationMenuTitle>Alerts</NavigationMenuTitle>
							<NavigationMenuDescription>
								Slack and email when a metric moves.
							</NavigationMenuDescription>
						</NavigationMenuLink>
					</NavigationMenuContent>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	);
}
