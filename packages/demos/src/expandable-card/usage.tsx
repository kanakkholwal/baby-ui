"use client";

import {
	ExpandableCard,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
} from "@baby-ui/react";

export function Example() {
	return (
		<ExpandableCard width={320} expandedWidth={420}>
			<ExpandableCardTrigger>
				<ExpandableCardText>
					<ExpandableCardTitle>Order #1042</ExpandableCardTitle>
					<ExpandableCardDescription>Shipped · arrives Friday</ExpandableCardDescription>
				</ExpandableCardText>
			</ExpandableCardTrigger>
			<ExpandableCardContent>
				Tracking, items and the delivery address go here.
			</ExpandableCardContent>
		</ExpandableCard>
	);
}
