<script lang="ts">
import {
	ModelSelector,
	ModelSelectorContent,
	ModelSelectorEffort,
	ModelSelectorEmpty,
	ModelSelectorHeader,
	ModelSelectorItem,
	ModelSelectorItemDescription,
	ModelSelectorItemIcon,
	ModelSelectorItemName,
	ModelSelectorItemText,
	ModelSelectorLabel,
	ModelSelectorList,
	ModelSelectorMore,
	ModelSelectorPane,
	ModelSelectorProvider,
	ModelSelectorProviders,
	ModelSelectorSearch,
	ModelSelectorSeparator,
	ModelSelectorTrigger,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import {
	type DemoEffort,
	EFFORT_LEVELS,
	EFFORT_NOTE,
	MODEL_PROVIDERS,
	MODELS,
	MORE_MODELS,
	SINGLE_MODELS,
} from "../data/model-selector";
import { controlProps } from "../data/preview-props";

// One provider (a plain list with Effort and More) beside several (the provider rail).
let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof ModelSelector>>(props));

let single = $state("claude-sonnet-5-5");
let singleEffort = $state<DemoEffort>("medium");
const singleName = $derived(
	[...SINGLE_MODELS, ...MORE_MODELS].find((m) => m.id === single)?.name,
);

let model = $state("gemini-2-5-pro");
let effort = $state<DemoEffort>("medium");
const chosen = $derived(MODELS.find((m) => m.id === model));
const markOf = (provider: string) =>
	MODEL_PROVIDERS.find((m) => m.id === provider)?.mark ?? "";
</script>

{#snippet mark(d: string)}
	<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path {d} /></svg>
{/snippet}

<div class="flex flex-wrap items-start justify-center gap-x-10 gap-y-4">
	<ModelSelector variant={p.variant} bind:value={single}>
		<ModelSelectorTrigger>{singleName}</ModelSelectorTrigger>
		<ModelSelectorContent>
			<ModelSelectorList>
				{#each SINGLE_MODELS as m (m.id)}
					<ModelSelectorItem value={m.id} keywords={[m.name, m.description]}>
						<ModelSelectorItemText>
							<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
							<ModelSelectorItemDescription>{m.description}</ModelSelectorItemDescription>
						</ModelSelectorItemText>
					</ModelSelectorItem>
				{/each}
				<ModelSelectorSeparator />
				<ModelSelectorEffort levels={EFFORT_LEVELS} bind:value={singleEffort} description={EFFORT_NOTE} />
				<ModelSelectorSeparator />
				<ModelSelectorMore>
					{#each MORE_MODELS as m (m.id)}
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

	<ModelSelector variant={p.variant} bind:value={model}>
		<ModelSelectorTrigger>{chosen?.name}</ModelSelectorTrigger>
		<ModelSelectorContent>
			<ModelSelectorProviders>
				{#each MODEL_PROVIDERS as provider (provider.id)}
					<ModelSelectorProvider value={provider.id} label={provider.name}>
						{@render mark(provider.mark)}
					</ModelSelectorProvider>
				{/each}
			</ModelSelectorProviders>
			<ModelSelectorPane>
				<ModelSelectorHeader>
					<ModelSelectorLabel class="px-0">Models</ModelSelectorLabel>
					<ModelSelectorSearch />
				</ModelSelectorHeader>
				<ModelSelectorList>
					<ModelSelectorEmpty />
					{#each MODELS as m (m.id)}
						<ModelSelectorItem value={m.id} provider={m.provider} keywords={[m.name]}>
							<ModelSelectorItemIcon>{@render mark(markOf(m.provider))}</ModelSelectorItemIcon>
							<ModelSelectorItemText>
								<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
							</ModelSelectorItemText>
							{#if m.id === model}
								<ModelSelectorEffort variant="slider" levels={EFFORT_LEVELS} bind:value={effort} />
							{/if}
						</ModelSelectorItem>
					{/each}
				</ModelSelectorList>
			</ModelSelectorPane>
		</ModelSelectorContent>
	</ModelSelector>
</div>
