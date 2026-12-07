"use client";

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
	type ModelSelectorVariant,
} from "@baby-ui/react";
import { type ComponentProps, useState } from "react";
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

type Props = Record<string, unknown>;

function Mark({ d }: { d: string }) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
			<path d={d} />
		</svg>
	);
}

const markOf = (provider: string) =>
	MODEL_PROVIDERS.find((p) => p.id === provider)?.mark ?? "";

function SingleProvider({ variant }: { variant?: ModelSelectorVariant }) {
	const [model, setModel] = useState("claude-sonnet-5-5");
	const [effort, setEffort] = useState<DemoEffort>("medium");
	const name = [...SINGLE_MODELS, ...MORE_MODELS].find((m) => m.id === model)?.name;
	return (
		<ModelSelector variant={variant} value={model} onValueChange={setModel}>
			<ModelSelectorTrigger>{name}</ModelSelectorTrigger>
			<ModelSelectorContent>
				<ModelSelectorList>
					{SINGLE_MODELS.map((m) => (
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
					<ModelSelectorEffort<DemoEffort>
						levels={EFFORT_LEVELS}
						value={effort}
						onValueChange={setEffort}
						description={EFFORT_NOTE}
					/>
					<ModelSelectorSeparator />
					<ModelSelectorMore>
						{MORE_MODELS.map((m) => (
							<ModelSelectorItem
								key={m.id}
								value={m.id}
								keywords={[m.name, m.description]}
							>
								<ModelSelectorItemText>
									<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
									<ModelSelectorItemDescription>
										{m.description}
									</ModelSelectorItemDescription>
								</ModelSelectorItemText>
							</ModelSelectorItem>
						))}
					</ModelSelectorMore>
				</ModelSelectorList>
			</ModelSelectorContent>
		</ModelSelector>
	);
}

function ByProvider({ variant }: { variant?: ModelSelectorVariant }) {
	const [model, setModel] = useState("gemini-2-5-pro");
	const [effort, setEffort] = useState<DemoEffort>("medium");
	const chosen = MODELS.find((m) => m.id === model);
	return (
		<ModelSelector variant={variant} value={model} onValueChange={setModel}>
			<ModelSelectorTrigger>{chosen?.name}</ModelSelectorTrigger>
			<ModelSelectorContent>
				<ModelSelectorProviders>
					{MODEL_PROVIDERS.map((provider) => (
						<ModelSelectorProvider
							key={provider.id}
							value={provider.id}
							label={provider.name}
						>
							<Mark d={provider.mark} />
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
									<Mark d={markOf(m.provider)} />
								</ModelSelectorItemIcon>
								<ModelSelectorItemText>
									<ModelSelectorItemName>{m.name}</ModelSelectorItemName>
								</ModelSelectorItemText>
								{m.id === model && (
									<ModelSelectorEffort<DemoEffort>
										variant="slider"
										levels={EFFORT_LEVELS}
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

/** One provider (a plain list with Effort and More) beside several (the provider rail). */
export function ModelSelectorDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof ModelSelector>>(props);
	return (
		<div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-4">
			<SingleProvider variant={p.variant} />
			<ByProvider variant={p.variant} />
		</div>
	);
}
