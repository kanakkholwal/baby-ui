"use client";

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
} from "@baby-ui/react";
import { useEffect, useState } from "react";

function Icon({ d, className }: { d: string; className?: string }) {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<path d={d} />
		</svg>
	);
}

const PATHS = {
	clip: "M21 12.5 12.7 20.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8",
	plan: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
};

const MODELS = [
	{ value: "fable-5", name: "Fable 5" },
	{ value: "sonnet-5", name: "Sonnet 5" },
];

export function Example({
	variant,
	size,
}: {
	variant?: ConversationVariant;
	size?: ConversationSize;
}) {
	const [turns, setTurns] = useState([
		{ id: 1, text: "Redesign the pricing page hero and tighten the CTA copy." },
	]);
	const [thinking, setThinking] = useState(true);
	const [model, setModel] = useState("fable-5");

	// Stands in for your request: the reply lands after a moment and the thinking row goes away.
	useEffect(() => {
		if (!thinking) return;
		const timer = setTimeout(() => setThinking(false), 4000);
		return () => clearTimeout(timer);
	}, [thinking]);

	return (
		<Conversation variant={variant} size={size} className="h-[26rem] w-full max-w-xl">
			<ConversationContent>
				{turns.map((turn) => (
					<Message key={turn.id} align="end" animated={false}>
						<MessageContent>
							<MessageBubble variant="card">{turn.text}</MessageBubble>
						</MessageContent>
					</Message>
				))}
				{thinking ? (
					<Reasoning thinking duration={1.6}>
						<ReasoningTrigger>
							<ReasoningIcon />
							<ReasoningTitle>Thought for 1.6s</ReasoningTitle>
							<ReasoningDuration />
						</ReasoningTrigger>
					</Reasoning>
				) : null}
			</ConversationContent>
			<ConversationScrollButton />
			<ConversationFooter>
				<Composer
					variant="plain"
					status={thinking ? "thinking" : "idle"}
					onStop={() => setThinking(false)}
					onSubmit={(text) => {
						setTurns((all) => [...all, { id: all.length + 1, text }]);
						setThinking(true);
					}}
				>
					<ComposerContent placeholder="Ask me anything" minRows={1} />
					<ComposerFooter>
						<ComposerFooterStart>
							<ComposerActions>
								<ComposerMenuLabel>Add</ComposerMenuLabel>
								<ComposerMenuItem>
									<ComposerMenuIcon>
										<Icon d={PATHS.clip} className="size-4" />
									</ComposerMenuIcon>
									<ComposerMenuTitle>Files and folders</ComposerMenuTitle>
								</ComposerMenuItem>
							</ComposerActions>
						</ComposerFooterStart>
						<ComposerFooterEnd>
							<ComposerModelPicker>
								<ComposerModelTrigger>
									{MODELS.find((entry) => entry.value === model)?.name}
								</ComposerModelTrigger>
								<ComposerModelContent>
									<ComposerModelLabel>Models</ComposerModelLabel>
									<ComposerModelGroup value={model} onValueChange={setModel}>
										{MODELS.map((entry) => (
											<ComposerModelItem
												key={entry.value}
												value={entry.value}
												label={entry.name}
											/>
										))}
									</ComposerModelGroup>
								</ComposerModelContent>
							</ComposerModelPicker>
							<ComposerSubmit />
						</ComposerFooterEnd>
					</ComposerFooter>
				</Composer>
			</ConversationFooter>
		</Conversation>
	);
}
