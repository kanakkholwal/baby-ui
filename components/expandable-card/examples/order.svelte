<script lang="ts">
import { Badge } from "@baby-ui/components/svelte/badge";
import {
	ExpandableCard,
	ExpandableCardAside,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardMedia,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
} from "@baby-ui/components/svelte/expandable-card";
</script>

<ExpandableCard variant="card" width={320} expandedWidth={420}>
	<ExpandableCardTrigger>
		<ExpandableCardMedia>
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
				<path d="M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10" />
			</svg>
		</ExpandableCardMedia>
		<ExpandableCardText>
			<ExpandableCardTitle>Order #1042</ExpandableCardTitle>
			<ExpandableCardDescription>Shipped · arrives Friday</ExpandableCardDescription>
		</ExpandableCardText>
		<ExpandableCardAside>
			<Badge variant="info" size="sm">In transit</Badge>
		</ExpandableCardAside>
	</ExpandableCardTrigger>
	<ExpandableCardContent>
		<ul class="grid gap-1.5">
			<li class="flex justify-between"><span>Oat milk, 6 × 1 L</span><span class="text-foreground tabular-nums">€14.40</span></li>
			<li class="flex justify-between"><span>Cold brew beans, 1 kg</span><span class="text-foreground tabular-nums">€22.00</span></li>
			<li class="flex justify-between"><span>Delivery</span><span class="text-foreground tabular-nums">Free</span></li>
		</ul>
	</ExpandableCardContent>
</ExpandableCard>
