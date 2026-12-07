import { describe, expect, it } from "bun:test";
import {
	DOWNLOAD_STEPS,
	type DownloadSnapshot,
	downloadDetail,
	downloadPercent,
	downloadPhase,
	formatBytes,
	formatEta,
	stepIndex,
	stepState,
} from "../download-card/format";

const MB = 1024 ** 2;
const bytes = DOWNLOAD_STEPS[0];
const snap = (patch: Partial<DownloadSnapshot>): DownloadSnapshot => ({
	status: "running",
	step: bytes,
	...patch,
});

describe("download card format", () => {
	it("scales bytes", () => {
		expect(formatBytes(0)).toBe("0 B");
		expect(formatBytes(512)).toBe("512 B");
		expect(formatBytes(1536)).toBe("2 KB");
		expect(formatBytes(5 * MB)).toBe("5.0 MB");
	});
	it("estimates time left", () => {
		expect(formatEta(0, 100)).toBe("");
		expect(formatEta(100, 0)).toBe("");
		expect(formatEta(500, 100)).toBe("5 s left");
		expect(formatEta(6000, 100)).toBe("1 min left");
		expect(formatEta(100 * 3600 * 2, 100)).toBe("2 h 0 min left");
	});
	it("measures the live step, clamped; a share step defaults to 100", () => {
		expect(downloadPercent(snap({ value: 50, max: 200 }))).toBe(25);
		expect(downloadPercent(snap({ value: 500, max: 200 }))).toBe(100);
		expect(downloadPercent(snap({ value: 40, step: { id: "v", label: "Verify" } }))).toBe(
			40,
		);
		expect(downloadPercent(snap({}))).toBeUndefined();
		expect(downloadPercent(snap({ status: "done" }))).toBe(100);
	});
	it("names the phase by step and status", () => {
		expect(downloadPhase(snap({}))).toBe("Download");
		expect(downloadPhase(snap({ status: "paused" }))).toBe("Paused");
		expect(downloadPhase(snap({ status: "done" }))).toBe("Download complete");
		expect(downloadPhase(snap({ status: "failed", error: "Disk full" }))).toBe(
			"Disk full",
		);
	});
	it("reads figures in the step's unit", () => {
		expect(downloadDetail(snap({ value: 2 * MB, max: 4 * MB, rate: MB }))).toBe(
			"2.0 MB of 4.0 MB · 1.0 MB/s · 2 s left",
		);
		const pages = { id: "r", label: "Render", unit: "count" as const, noun: "page" };
		expect(downloadDetail(snap({ step: pages, value: 12, max: 40, rate: 4 }))).toBe(
			"12 of 40 pages · 4 pages/s · 7 s left",
		);
		expect(downloadDetail(snap({ status: "queued" }))).toBe("");
	});
	it("places steps around the live one, all done when the job is", () => {
		const steps = [
			{ id: "a", label: "A" },
			{ id: "b", label: "B" },
		];
		expect(stepIndex(steps, "b", "running")).toBe(1);
		expect(stepIndex(steps, "b", "done")).toBe(2);
		expect([0, 1].map((i) => stepState(i, 1))).toEqual(["done", "current"]);
	});
});
