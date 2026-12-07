<script lang="ts">
import { Button } from "@baby-ui/components/svelte/button";
import {
	ExpandableCard,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardFooter,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
} from "@baby-ui/components/svelte/expandable-card";

let open = $state(false);
</script>

<ExpandableCard width={280} expandedWidth={460} bind:open>
	<ExpandableCardTrigger>
		<ExpandableCardText>
			<ExpandableCardTitle>Team plan</ExpandableCardTitle>
			<ExpandableCardDescription>8 of 10 seats used</ExpandableCardDescription>
		</ExpandableCardText>
	</ExpandableCardTrigger>
	<ExpandableCardContent>
		Opened, the card grows from 280 to 460 px wide, never past its container, while the height
		opens on the same spring.
		<ExpandableCardFooter>
			<Button size="sm" variant="ghost" onclick={() => (open = false)}>Close</Button>
		</ExpandableCardFooter>
	</ExpandableCardContent>
</ExpandableCard>
