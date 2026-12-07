<script lang="ts">
import {
	ModelSelector,
	ModelSelectorContent,
	ModelSelectorEffort,
	ModelSelectorItem,
	ModelSelectorItemDescription,
	ModelSelectorItemName,
	ModelSelectorItemText,
	ModelSelectorList,
	ModelSelectorMore,
	ModelSelectorSeparator,
	ModelSelectorTrigger,
} from "@baby-ui/components/svelte/model-selector";

const MODELS = [
	{ id: "fable", name: "Claude Fable 5.2", description: "For your toughest challenges" },
	{ id: "opus", name: "Claude Opus 5.5", description: "Complex work and everyday tasks" },
	{
		id: "sonnet",
		name: "Claude Sonnet 5.5",
		description: "Most efficient for simpler tasks",
	},
] as const;
const OLDER = [
	{ id: "opus-4-1", name: "Claude Opus 4.1", description: "Previous generation" },
	{ id: "sonnet-4-5", name: "Claude Sonnet 4.5", description: "Previous generation" },
] as const;
const EFFORT = [
	{ value: "low", label: "Low" },
	{ value: "medium", label: "Medium", badge: "Recommended" },
	{ value: "high", label: "High" },
	{ value: "max", label: "Max", badge: "5× usage", tone: "warning" },
] as const;

type Model = (typeof MODELS)[number]["id"] | (typeof OLDER)[number]["id"];
type Effort = (typeof EFFORT)[number]["value"];

let model = $state<Model>("sonnet");
let effort = $state<Effort>("medium");
const name = $derived([...MODELS, ...OLDER].find((m) => m.id === model)?.name);
</script>

<ModelSelector bind:value={model}>
	<ModelSelectorTrigger>{name}</ModelSelectorTrigger>
	<ModelSelectorContent>
		<ModelSelectorList>
			{#each MODELS as m (m.id)}
				<ModelSelectorItem value={m.id} keywords={[m.name, m.description]}>
					<ModelSelectorItemText>
						<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
						<ModelSelectorItemDescription>{m.description}</ModelSelectorItemDescription>
					</ModelSelectorItemText>
				</ModelSelectorItem>
			{/each}
			<ModelSelectorSeparator />
			<ModelSelectorEffort
				levels={EFFORT}
				bind:value={effort}
				description="Higher effort thinks longer and gives fuller answers, but uses your limits faster."
			/>
			<ModelSelectorSeparator />
			<ModelSelectorMore>
				{#each OLDER as m (m.id)}
					<ModelSelectorItem value={m.id} keywords={[m.name, m.description]}>
						<ModelSelectorItemText>
							<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
							<ModelSelectorItemDescription>{m.description}</ModelSelectorItemDescription>
						</ModelSelectorItemText>
					</ModelSelectorItem>
				{/each}
			</ModelSelectorMore>
		</ModelSelectorList>
	</ModelSelectorContent>
</ModelSelector>
