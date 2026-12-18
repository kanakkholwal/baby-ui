import { expect, test } from "bun:test";
import { input } from "../input/variants";
import { inputGroup } from "../input-group/variants";
import { cn } from "../lib/cn";
import { textarea } from "../textarea/variants";

// The inner control painted its own focus halo inside the group's (user screenshot, 2026-12-18).
test("a group control keeps none of the field frame's shadows or disabled dim", () => {
	for (const base of [input(), textarea()]) {
		const merged = cn(base, inputGroup().control()).split(" ");
		const leaked = merged.filter((c) =>
			/shadow-\(|disabled:bg-foreground|disabled:opacity-50/.test(c),
		);
		expect(leaked).toEqual([]);
	}
});
