import { defineComponent, variantsOf } from "@baby-ui/registry-schema";
import {
	rimLightBeam as rimLightBeamVariants,
	rimLight as rimLightVariants,
} from "./variants";

const VARIANTS = ["surface", "ghost"];
const BEAM_VARIANTS = ["line", "bloom"];
const TONES = ["iridescent", "primary", "mono"];

export const rimLight = defineComponent({
	slug: "rim-light",
	name: "Rim Light",
	description:
		"A light band orbiting the rim of a pill or card, with a soft bloom bleeding inward, for working and waiting states.",
	category: "animated",
	status: "beta",
	variants: {
		...variantsOf(rimLightVariants, ["variant"]),
		...variantsOf(rimLightBeamVariants, ["tone"]),
	},
	props: [
		{
			name: "active",
			type: "boolean",
			description:
				"RimLight: show the light. It fades in and out, so flip it on send and reply.",
			default: true,
			control: { kind: "boolean" },
		},
		{
			name: "variant",
			type: VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"RimLight: paint a card surface under the light, or nothing for a host that keeps its own background.",
			default: "surface",
			control: { kind: "select", options: VARIANTS },
		},
		{
			name: "radius",
			type: "number",
			description: "RimLight: corner radius in px. Defaults to a full pill.",
			control: { kind: "none" },
		},
		{
			name: "variant",
			type: BEAM_VARIANTS.map((v) => `"${v}"`).join(" | "),
			description:
				"RimLightBeam: crisp line with glow and bloom, or the bloom alone as a soft wash for another beam to lead.",
			default: "line",
			control: { kind: "none" },
		},
		{
			name: "tone",
			type: TONES.map((v) => `"${v}"`).join(" | "),
			description: "RimLightBeam: the gradient along the band.",
			default: "iridescent",
			control: { kind: "select", options: TONES },
		},
		{
			name: "colors",
			type: "[string, string, string, string]",
			description: "RimLightBeam: four CSS colours, left to right; overrides tone.",
			control: { kind: "none" },
		},
		{
			name: "speed",
			type: "number",
			description: "RimLightBeam: seconds per lap.",
			default: 4.5,
			control: { kind: "number", min: 1, max: 12, step: 0.5 },
		},
		{
			name: "arc",
			type: "number",
			description: "RimLightBeam: share of the perimeter the band covers, in degrees.",
			default: 120,
			control: { kind: "number", min: 20, max: 300, step: 10 },
		},
		{
			name: "line",
			type: "number",
			description: "RimLightBeam: crisp line width in px; the glow scales with it.",
			default: 2.5,
			control: { kind: "number", min: 1, max: 6, step: 0.5 },
		},
		{
			name: "bloom",
			type: "number",
			description:
				"RimLightBeam: how far the bloom bleeds inward, in px. 0 turns it off.",
			default: 16,
			control: { kind: "number", min: 0, max: 40, step: 2 },
		},
		{
			name: "bloomStrength",
			type: "number",
			description: "RimLightBeam: bloom opacity, 0 to 1.",
			default: 0.3,
			control: { kind: "number", min: 0, max: 1, step: 0.05 },
		},
		{
			name: "intensity",
			type: "number",
			description: "RimLightBeam: overall light opacity, 0 to 1.",
			default: 0.7,
			control: { kind: "number", min: 0.1, max: 1, step: 0.05 },
		},
		{
			name: "taper",
			type: "number",
			description: "RimLightBeam: fraction of the band that fades at each end, 0 to 1.",
			default: 0,
			control: { kind: "number", min: 0, max: 1, step: 0.1 },
		},
		{
			name: "offset",
			type: "number",
			description:
				"RimLightBeam: moves the band forward by this fraction of the lap, to line up stacked beams.",
			default: 0,
			control: { kind: "none" },
		},
		{
			name: "reverse",
			type: "boolean",
			description: "RimLightBeam: run counterclockwise.",
			default: false,
			control: { kind: "boolean" },
		},
		{
			name: "blend",
			type: "string",
			description:
				"RimLightBeam: mix-blend-mode, e.g. screen to read as light on a surface.",
			control: { kind: "none" },
		},
		{
			name: "children",
			type: "ReactNode | Snippet",
			description:
				"RimLight: one or more RimLightBeam, then RimLightContent holding what the light wraps.",
			control: { kind: "none" },
		},
	],
	motion: {
		springs: [],
		reducedMotion: "The band stops where it is; the active fade stays.",
		behaviour: [
			"Each beam is three stroke layers (bloom, glow, line) dashed along the rim at a constant speed; the soft layers trail the tip.",
			"active fades the light over 450ms, so it lights up and settles instead of snapping.",
		],
	},
	a11y: {
		notes: [
			"The light is aria-hidden; the root sets aria-busy while active.",
			"Content inside RimLightContent keeps its own semantics and focus order.",
		],
	},
	licenseOrigin: {
		source: "BoardUI",
		url: "https://www.boardui.com",
		license: "MIT",
		copyright: "Copyright (c) 2026 Mertcan Dundar Esmergul (BoardUI)",
	},
	impl: {
		react: {
			entry: "RimLight",
		},
		svelte: {
			entry: "RimLight",
		},
	},
	keywords: ["loader", "glow", "border", "beam", "composer", "thinking", "orbit"],
});
