import {
	ModelSelector,
	ModelSelectorContent,
	ModelSelectorEffort,
	ModelSelectorEmpty,
	ModelSelectorHeader,
	ModelSelectorItem,
	ModelSelectorItemIcon,
	ModelSelectorItemName,
	ModelSelectorItemText,
	ModelSelectorLabel,
	ModelSelectorList,
	ModelSelectorPane,
	ModelSelectorProvider,
	ModelSelectorProviders,
	ModelSelectorSearch,
	ModelSelectorTrigger,
} from "@baby-ui/components/react/model-selector";
import { useState } from "react";

const PROVIDERS = [
	{
		id: "anthropic",
		name: "Anthropic",
		mark: "M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z",
	},
	{
		id: "google",
		name: "Google",
		mark: "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81",
	},
	{
		id: "mistral",
		name: "Mistral",
		mark: "M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z",
	},
] as const;
const MODELS = [
	{ id: "claude-opus-5-5", provider: "anthropic", name: "Claude Opus 5.5" },
	{ id: "claude-sonnet-5-5", provider: "anthropic", name: "Claude Sonnet 5.5" },
	{ id: "gemini-2-5-pro", provider: "google", name: "Gemini 2.5 Pro" },
	{ id: "gemini-2-5-flash", provider: "google", name: "Gemini 2.5 Flash" },
	{ id: "mistral-large", provider: "mistral", name: "Mistral Large" },
	{ id: "codestral", provider: "mistral", name: "Codestral" },
] as const;
const EFFORT = [
	{ value: "low", label: "Low" },
	{ value: "medium", label: "Medium" },
	{ value: "high", label: "High" },
] as const;

type Model = (typeof MODELS)[number]["id"];
type Effort = (typeof EFFORT)[number]["value"];

const mark = (provider: string) => PROVIDERS.find((p) => p.id === provider)?.mark;

export default function ByProvider() {
	const [model, setModel] = useState<Model>("gemini-2-5-pro");
	const [effort, setEffort] = useState<Effort>("medium");
	return (
		<ModelSelector<Model> variant="framed" value={model} onValueChange={setModel}>
			<ModelSelectorTrigger>
				{MODELS.find((m) => m.id === model)?.name}
			</ModelSelectorTrigger>
			<ModelSelectorContent>
				<ModelSelectorProviders>
					{PROVIDERS.map((p) => (
						<ModelSelectorProvider key={p.id} value={p.id} label={p.name}>
							<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
								<path d={p.mark} />
							</svg>
						</ModelSelectorProvider>
					))}
				</ModelSelectorProviders>
				<ModelSelectorPane>
					<ModelSelectorHeader>
						<ModelSelectorLabel className="px-0">Models</ModelSelectorLabel>
						<ModelSelectorSearch />
					</ModelSelectorHeader>
					<ModelSelectorList>
						<ModelSelectorEmpty />
						{MODELS.map((m) => (
							<ModelSelectorItem
								key={m.id}
								value={m.id}
								provider={m.provider}
								keywords={[m.name]}
							>
								<ModelSelectorItemIcon>
									<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
										<path d={mark(m.provider)} />
									</svg>
								</ModelSelectorItemIcon>
								<ModelSelectorItemText>
									<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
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
				</ModelSelectorPane>
			</ModelSelectorContent>
		</ModelSelector>
	);
}
