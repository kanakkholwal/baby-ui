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
	ModelSelectorSeparator,
	ModelSelectorTrigger,
} from "@baby-ui/svelte";

const MODELS = [
	{ id: "opus", name: "Claude Opus 5.5", description: "Complex work and everyday tasks" },
	{
		id: "sonnet",
		name: "Claude Sonnet 5.5",
		description: "Most efficient for simpler tasks",
	},
] as const;
const EFFORT = [
	{ value: "low", label: "Low" },
	{ value: "high", label: "High" },
] as const;

type Model = (typeof MODELS)[number]["id"];
type Effort = (typeof EFFORT)[number]["value"];

let model = $state<Model>("sonnet");
let effort = $state<Effort>("low");
</script>

<ModelSelector bind:value={model}>
	<ModelSelectorTrigger>{MODELS.find((m) => m.id === model)?.name}</ModelSelectorTrigger>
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
			<ModelSelectorEffort levels={EFFORT} bind:value={effort} />
		</ModelSelectorList>
	</ModelSelectorContent>
</ModelSelector>
