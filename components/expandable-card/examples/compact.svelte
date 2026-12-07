<script lang="ts">
import {
	ExpandableCard,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
} from "@baby-ui/components/svelte/expandable-card";
</script>

<div class="grid w-full max-w-sm gap-2">
	<ExpandableCard size="sm" defaultOpen>
		<ExpandableCardTrigger>
			<ExpandableCardText>
				<ExpandableCardTitle>Notifications</ExpandableCardTitle>
				<ExpandableCardDescription>Email and push, weekly digest</ExpandableCardDescription>
			</ExpandableCardText>
		</ExpandableCardTrigger>
		<ExpandableCardContent>Mentions and replies arrive at once; everything else waits for Monday's digest.</ExpandableCardContent>
	</ExpandableCard>
	<ExpandableCard size="sm">
		<ExpandableCardTrigger>
			<ExpandableCardText>
				<ExpandableCardTitle>Privacy</ExpandableCardTitle>
				<ExpandableCardDescription>Profile visible to your team</ExpandableCardDescription>
			</ExpandableCardText>
		</ExpandableCardTrigger>
		<ExpandableCardContent>Only people in your workspace see your name, photo and status.</ExpandableCardContent>
	</ExpandableCard>
</div>
