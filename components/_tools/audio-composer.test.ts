import { describe, expect, it } from "bun:test";
import {
	DELIVERY_TAGS,
	deliveryTrigger,
	formatClock,
	nextVoice,
	type ScriptLine,
	scriptSeconds,
	voiceOrbStyle,
} from "../audio-composer/script";

const VOICES = [
	{ id: "ava", name: "Ava" },
	{ id: "leo", name: "Leo" },
];

const line = (
	voice: string,
	text: string,
	tags: ScriptLine["tags"] = [],
): ScriptLine => ({
	id: voice + text,
	voice,
	text,
	tags,
});

describe("audio composer script", () => {
	it("estimates spoken length from words and speed", () => {
		const lines = [
			line(
				"ava",
				"one two three four five six seven eight nine ten eleven twelve thirteen",
			),
		];
		expect(scriptSeconds(lines, 1, DELIVERY_TAGS)).toBeCloseTo(13 / 2.6);
		expect(scriptSeconds(lines, 2, DELIVERY_TAGS)).toBeCloseTo(13 / 5.2);
	});
	it("counts a pause and leaves cue words out of the speech", () => {
		const text = "Wait [pause] go";
		const pause = {
			kind: "delivery",
			char: "[",
			id: "pause",
			label: "pause]",
			start: 5,
			end: 12,
		};
		expect(scriptSeconds([line("ava", text, [pause])], 1, DELIVERY_TAGS)).toBeCloseTo(
			2 / 2.6 + 1,
		);
	});
	it("reads lengths as a clock", () => {
		expect(formatClock(8.4)).toBe("0:08");
		expect(formatClock(102)).toBe("1:42");
	});
	it("hands a new line to whoever did not speak last", () => {
		expect(nextVoice([line("ava", "hi")], VOICES)).toBe("leo");
		expect(nextVoice([line("leo", "hi")], VOICES)).toBe("ava");
		expect(nextVoice([], VOICES)).toBe("ava");
	});
	it("closes the bracket in cue labels", () => {
		const trigger = deliveryTrigger(DELIVERY_TAGS);
		expect(trigger.char).toBe("[");
		expect(trigger.items[0]?.label).toBe("laughs]");
	});
	it("gives each voice a pigment, custom colours first", () => {
		const style = voiceOrbStyle(
			[...VOICES, { id: "mara", name: "Mara", colors: ["#111", "#222", "#333"] }],
			"mara",
		);
		expect(style["--orb-base"]).toBe("#111");
		expect(voiceOrbStyle(VOICES, "ava")["--orb-base"]).not.toBe(
			voiceOrbStyle(VOICES, "leo")["--orb-base"],
		);
	});
});
