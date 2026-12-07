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
} from "@baby-ui/react";
import { useState } from "react";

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

export function Example() {
	const [model, setModel] = useState<Model>("sonnet");
	const [effort, setEffort] = useState<Effort>("low");
	return (
		<ModelSelector<Model> value={model} onValueChange={setModel}>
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
						</ModelSelectorItem>
					))}
					<ModelSelectorSeparator />
					<ModelSelectorEffort<Effort>
						levels={EFFORT}
						value={effort}
						onValueChange={setEffort}
					/>
				</ModelSelectorList>
			</ModelSelectorContent>
		</ModelSelector>
	);
}
