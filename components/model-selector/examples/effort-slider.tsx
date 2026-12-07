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
} from "@baby-ui/components/react/model-selector";
import { useState } from "react";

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

/** Stays open after a pick, so effort can be set on the chosen model right away. */
export default function EffortSlider() {
	const [model, setModel] = useState<Model>("gpt-5-mini");
	const [effort, setEffort] = useState<Effort>("low");
	return (
		<ModelSelector<Model> value={model} onValueChange={setModel} closeOnSelect={false}>
			<ModelSelectorTrigger>
				{MODELS.find((m) => m.id === model)?.name}
			</ModelSelectorTrigger>
			<ModelSelectorContent>
				<ModelSelectorList>
					{MODELS.map((m) => (
						<ModelSelectorItem key={m.id} value={m.id} keywords={[m.name, m.description]}>
							<ModelSelectorItemText>
								<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
								<ModelSelectorItemDescription>
									{m.description}
								</ModelSelectorItemDescription>
							</ModelSelectorItemText>
							{m.id === model && (
								<ModelSelectorEffort<Effort>
									variant="slider"
									levels={EFFORT}
									value={effort}
									onValueChange={setEffort}
								/>
							)}
						</ModelSelectorItem>
					))}
				</ModelSelectorList>
			</ModelSelectorContent>
		</ModelSelector>
	);
}
