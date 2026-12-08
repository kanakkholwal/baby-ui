<script lang="ts">
import {
	Badge,
	Button,
	ExpandableCard,
	ExpandableCardAside,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardFooter,
	ExpandableCardMedia,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
	TextTransition,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof ExpandableCard>>(props));

const PHASES = ["Queued", "Building · 18s", "Ready in 42s · 3 checks passed"];
let phase = $state(PHASES.length - 1);
const ready = $derived(phase === PHASES.length - 1);

// The demo plays a redeploy; the card only shows what it is given.
$effect(() => {
	if (ready) return;
	const next = phase + 1;
	const id = setTimeout(() => (phase = next), 1800);
	return () => clearTimeout(id);
});
</script>

<ExpandableCard width={340} expandedWidth={440} variant={p.variant} size={p.size}>
	<ExpandableCardTrigger>
		<ExpandableCardMedia>
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"
				><path d="M12 3 21 19H3L12 3Z" /></svg
			>
		</ExpandableCardMedia>
		<ExpandableCardText>
			<ExpandableCardTitle>Production deploy</ExpandableCardTitle>
			<ExpandableCardDescription>
				<TextTransition text={PHASES[phase] ?? ""} variant="shared-axis-y" />
			</ExpandableCardDescription>
		</ExpandableCardText>
		<ExpandableCardAside>
			<Badge variant={ready ? "success" : "secondary"} size="sm" dot>{ready ? "Live" : "Deploying"}</Badge>
		</ExpandableCardAside>
	</ExpandableCardTrigger>
	<ExpandableCardContent>
		<dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
			<dt>Branch</dt>
			<dd class="text-foreground">main</dd>
			<dt>Commit</dt>
			<dd class="font-mono text-foreground text-xs leading-5">8f3c21a</dd>
			<dt>Regions</dt>
			<dd class="text-foreground">Frankfurt, Virginia</dd>
		</dl>
		<ExpandableCardFooter>
			<Button size="sm" variant="secondary" disabled={!ready} onclick={() => (phase = 0)}>Redeploy</Button>
		</ExpandableCardFooter>
	</ExpandableCardContent>
</ExpandableCard>
