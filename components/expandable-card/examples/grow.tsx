import { Button } from "@baby-ui/components/react/button";
import {
	ExpandableCard,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardFooter,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
} from "@baby-ui/components/react/expandable-card";
import { useState } from "react";

export default function ExpandableCardGrow() {
	const [open, setOpen] = useState(false);
	return (
		<ExpandableCard width={280} expandedWidth={460} open={open} onOpenChange={setOpen}>
			<ExpandableCardTrigger>
				<ExpandableCardText>
					<ExpandableCardTitle>Team plan</ExpandableCardTitle>
					<ExpandableCardDescription>8 of 10 seats used</ExpandableCardDescription>
				</ExpandableCardText>
			</ExpandableCardTrigger>
			<ExpandableCardContent>
				Opened, the card grows from 280 to 460 px wide, never past its container, while
				the height opens on the same spring.
				<ExpandableCardFooter>
					<Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
						Close
					</Button>
				</ExpandableCardFooter>
			</ExpandableCardContent>
		</ExpandableCard>
	);
}
