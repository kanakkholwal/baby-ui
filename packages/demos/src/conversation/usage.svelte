<script lang="ts">
import {
	Composer,
	ComposerActions,
	ComposerContent,
	ComposerFooter,
	ComposerFooterEnd,
	ComposerFooterStart,
	ComposerMenuIcon,
	ComposerMenuItem,
	ComposerMenuLabel,
	ComposerMenuTitle,
	ComposerModelContent,
	ComposerModelGroup,
	ComposerModelItem,
	ComposerModelLabel,
	ComposerModelPicker,
	ComposerModelTrigger,
	ComposerSubmit,
	Conversation,
	ConversationContent,
	ConversationFooter,
	ConversationScrollButton,
	type ConversationSize,
	type ConversationVariant,
	Message,
	MessageBubble,
	MessageContent,
	Reasoning,
	ReasoningDuration,
	ReasoningIcon,
	ReasoningTitle,
	ReasoningTrigger,
} from "@baby-ui/svelte";

let { variant, size }: { variant?: ConversationVariant; size?: ConversationSize } =
	$props();

const PATHS = {
	clip: "M21 12.5 12.7 20.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8",
	plan: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
};

const MODELS = [
	{ value: "fable-5", name: "Fable 5" },
	{ value: "sonnet-5", name: "Sonnet 5" },
];

let turns = $state([
	{ id: 1, text: "Redesign the pricing page hero and tighten the CTA copy." },
]);
let thinking = $state(true);
let model = $state("fable-5");

// Stands in for your request: the reply lands after a moment and the thinking row goes away.
$effect(() => {
	if (!thinking) return;
	const timer = setTimeout(() => (thinking = false), 4000);
	return () => clearTimeout(timer);
});
</script>

{#snippet glyph(d: string, size?: string)}
	<svg class={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path {d} /></svg>
{/snippet}

<Conversation {variant} {size} class="h-[26rem] w-full max-w-xl">
	<ConversationContent>
		{#each turns as turn (turn.id)}
			<Message align="end" animated={false}>
				<MessageContent>
					<MessageBubble variant="card">{turn.text}</MessageBubble>
				</MessageContent>
			</Message>
		{/each}
		{#if thinking}
			<Reasoning thinking duration={1.6}>
				<ReasoningTrigger>
					<ReasoningIcon />
					<ReasoningTitle>Thought for 1.6s</ReasoningTitle>
					<ReasoningDuration />
				</ReasoningTrigger>
			</Reasoning>
		{/if}
	</ConversationContent>
	<ConversationScrollButton />
	<ConversationFooter>
		<Composer
			variant="plain"
			status={thinking ? "thinking" : "idle"}
			onStop={() => (thinking = false)}
			onSubmit={(text) => {
				turns = [...turns, { id: turns.length + 1, text }];
				thinking = true;
			}}
		>
			<ComposerContent placeholder="Ask me anything" minRows={1} />
			<ComposerFooter>
				<ComposerFooterStart>
					<ComposerActions>
						<ComposerMenuLabel>Add</ComposerMenuLabel>
						<ComposerMenuItem>
							<ComposerMenuIcon>{@render glyph(PATHS.clip, "size-4")}</ComposerMenuIcon>
							<ComposerMenuTitle>Files and folders</ComposerMenuTitle>
						</ComposerMenuItem>
					</ComposerActions>
				</ComposerFooterStart>
				<ComposerFooterEnd>
					<ComposerModelPicker>
						<ComposerModelTrigger>{MODELS.find((entry) => entry.value === model)?.name}</ComposerModelTrigger>
						<ComposerModelContent>
							<ComposerModelLabel>Models</ComposerModelLabel>
							<ComposerModelGroup bind:value={model}>
								{#each MODELS as entry (entry.value)}
									<ComposerModelItem value={entry.value} label={entry.name} />
								{/each}
							</ComposerModelGroup>
						</ComposerModelContent>
					</ComposerModelPicker>
					<ComposerSubmit />
				</ComposerFooterEnd>
			</ComposerFooter>
		</Composer>
	</ConversationFooter>
</Conversation>
