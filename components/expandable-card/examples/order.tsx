import { Badge } from "@baby-ui/components/react/badge";
import {
	ExpandableCard,
	ExpandableCardAside,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardMedia,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
} from "@baby-ui/components/react/expandable-card";

export default function ExpandableCardOrder() {
	return (
		<ExpandableCard variant="card" width={320} expandedWidth={420}>
			<ExpandableCardTrigger>
				<ExpandableCardMedia>
					<svg
						aria-hidden
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.75"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10" />
					</svg>
				</ExpandableCardMedia>
				<ExpandableCardText>
					<ExpandableCardTitle>Order #1042</ExpandableCardTitle>
					<ExpandableCardDescription>Shipped · arrives Friday</ExpandableCardDescription>
				</ExpandableCardText>
				<ExpandableCardAside>
					<Badge variant="info" size="sm">
						In transit
					</Badge>
				</ExpandableCardAside>
			</ExpandableCardTrigger>
			<ExpandableCardContent>
				<ul className="grid gap-1.5">
					<li className="flex justify-between">
						<span>Oat milk, 6 × 1 L</span>
						<span className="text-foreground tabular-nums">€14.40</span>
					</li>
					<li className="flex justify-between">
						<span>Cold brew beans, 1 kg</span>
						<span className="text-foreground tabular-nums">€22.00</span>
					</li>
					<li className="flex justify-between">
						<span>Delivery</span>
						<span className="text-foreground tabular-nums">Free</span>
					</li>
				</ul>
			</ExpandableCardContent>
		</ExpandableCard>
	);
}
