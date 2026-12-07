import { describe, expect, it } from "bun:test";
import { itemVisible, levelIndex, typeaheadMatch } from "../model-selector/selector";

const NAMES = ["Sonar", "Sonnet", "Haiku", "Opus"];

describe("model selector", () => {
	it("shows a model under its own tab, and every provider while searching", () => {
		expect(itemVisible("atlas", "atlas", "")).toBe(true);
		expect(itemVisible("atlas", "lumen", "")).toBe(false);
		expect(itemVisible("atlas", "lumen", "rea")).toBe(true);
		expect(itemVisible(undefined, "lumen", "")).toBe(true);
		expect(itemVisible("atlas", undefined, "")).toBe(true);
	});
	it("jumps to the next name with the typed prefix, wrapping", () => {
		expect(typeaheadMatch(NAMES, "s", -1)).toBe(0);
		expect(typeaheadMatch(NAMES, "s", 0)).toBe(1);
		expect(typeaheadMatch(NAMES, "s", 1)).toBe(0);
		expect(typeaheadMatch(NAMES, "sonn", -1)).toBe(1);
		expect(typeaheadMatch(NAMES, "O", 3)).toBe(3);
		expect(typeaheadMatch(NAMES, "x", 0)).toBe(-1);
		expect(typeaheadMatch(NAMES, "", 0)).toBe(-1);
	});
	it("places the effort value among its levels, first when unknown", () => {
		const levels = [
			{ value: "low", label: "Low" },
			{ value: "high", label: "High" },
		];
		expect(levelIndex(levels, "high")).toBe(1);
		expect(levelIndex(levels, "gone")).toBe(0);
	});
});
