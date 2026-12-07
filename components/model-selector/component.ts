import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import { modelSelector as modelSelectorVariants } from "./variants";

const VARIANTS = ["plain", "framed"];

export const modelSelector = defineComponent({
	slug: "model-selector",
	name: "Model Selector",
	description:
		"Pick the model an agent runs on, by provider when there are several, with how hard it should think beside it.",
	category: "agents",
	status: "experimental",
	added: "2026-12-08",
	variants: variantsOf(modelSelectorVariants, ["variant"]),
	props: [
		{
			name: "value / onValueChange",
			type: "T / (value: T) => void",
			description:
				"The chosen model id, typed from your own list. Bindable in Svelte; `defaultValue` in React.",
			control: { kind: "none" },
		},
		{
			name: "provider / onProviderChange",
			type: "string / (provider: string) => void",
			description:
				"The provider tab on show. Defaults to the chosen model's provider; a search shows every provider.",
			control: { kind: "none" },
		},
		{
			name: "closeOnSelect",
			type: "boolean",
			description: "Close once a model is picked. Turn off to adjust effort right after.",
			default: "true",
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: VARIANTS.map((value) => `"${value}"`).join(" | "),
			description:
				"`plain` is one surface with a tinted rail; `framed` sets the rail on the rim beside a raised list.",
			default: "plain",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "ModelSelectorEffort levels / variant",
			type: '{ value; label; badge?; tone? }[] / "list" | "slider"',
			description:
				"`list` is a row opening named levels with badges; `slider` a pill on the chosen model opening a Faster to Smarter track.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "Panels appear without scaling; the search field stops widening.",
		behaviour: [
			"The panel and its side panels unfold from their anchors like every popover.",
			"Quick search widens on focus to give the query room.",
		],
	},
	a11y: {
		keyboard: [
			{
				keys: ["ArrowUp", "ArrowDown"],
				action: "Move through models, or providers in the rail",
			},
			{
				keys: ["ArrowRight"],
				action: "Open Effort or More models, or move from the rail to the list",
			},
			{
				keys: ["ArrowLeft"],
				action: "Close a side panel, or move from the list to the rail",
			},
			{ keys: ["Enter"], action: "Choose the highlighted model or level" },
			{
				keys: ["A-Z"],
				action: "Jump to the next model whose name starts with the typed letters",
			},
		],
		notes: [
			"The list is a listbox; the chosen model is marked aria-checked as well as shown.",
			"The rail is a vertical tab list; each icon tab is named by its provider.",
			"Effort and More models rows announce a popup and whether it is open.",
		],
	},
	guidance: {
		when: [
			"Chat and agent apps where people pick a model, and often how hard it thinks.",
		],
		whenNot: [
			{ text: "Picking a model inside the prompt box itself.", use: "composer" },
			{ text: "A plain list of options.", use: "select" },
		],
		responsive: [
			"The two-pane panel is 320px wide with a five-row list; the rail and list scroll on their own.",
		],
		performance: [
			"Hidden providers' models are not rendered, so long catalogues stay light.",
		],
		ai: [
			'Compose ModelSelectorTrigger and ModelSelectorContent. One provider: ModelSelectorList with ModelSelectorItem rows (ModelSelectorItemText holding ItemName and ItemDescription, an optional ItemIcon first; pass `keywords` for search), a ModelSelectorSeparator, ModelSelectorEffort and ModelSelectorMore. Several: ModelSelectorProviders (ModelSelectorProvider per provider, an icon child) and a ModelSelectorPane holding ModelSelectorHeader (Label, Search) and the list; give each item `provider`, and the chosen item a `ModelSelectorEffort variant="slider"` child.',
		],
	},
	impl: {
		react: { entry: "ModelSelector" },
		svelte: { entry: "ModelSelector" },
	},
	keywords: ["model", "provider", "llm", "effort", "reasoning", "picker", "agent"],
});
