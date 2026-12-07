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
	ModelSelectorTrigger,
} from "@baby-ui/components/svelte/model-selector";

// Stays open after a pick, so effort can be set on the chosen model right away.
const MODELS = [
	{ id: "gpt-5", name: "GPT-5", description: "Flagship reasoning" },
	{ id: "gpt-5-mini", name: "GPT-5 mini", description: "Faster, cheaper reasoning" },
	{ id: "gpt-5-nano", name: "GPT-5 nano", description: "Lowest latency" },
] as const;
const EFFORT = [
	{ value: "minimal", label: "Minimal" },
	{ value: "low", label: "Low" },
	{ value: "medium", label: "Medium" },
	{ value: "high", label: "High" },
] as const;

type Model = (typeof MODELS)[number]["id"];
type Effort = (typeof EFFORT)[number]["value"];

let model = $state<Model>("gpt-5-mini");
let effort = $state<Effort>("low");
</script>

<ModelSelector bind:value={model} closeOnSelect={false}>
	<ModelSelectorTrigger>{MODELS.find((m) => m.id === model)?.name}</ModelSelectorTrigger>
	<ModelSelectorContent>
		<ModelSelectorList>
			{#each MODELS as m (m.id)}
				<ModelSelectorItem value={m.id} keywords={[m.name, m.description]}>
					<ModelSelectorItemText>
						<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
						<ModelSelectorItemDescription>{m.description}</ModelSelectorItemDescription>
					</ModelSelectorItemText>
					{#if m.id === model}
						<ModelSelectorEffort variant="slider" levels={EFFORT} bind:value={effort} />
					{/if}
				</ModelSelectorItem>
			{/each}
		</ModelSelectorList>
	</ModelSelectorContent>
</ModelSelector>
