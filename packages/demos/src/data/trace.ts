// Sample run for the Trace demos: a coding agent pinning a dependency. The component takes no data.
export const TRACE_ICONS = {
	search: "m20 20-3.5-3.5M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z",
	file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5",
	terminal: "m5 8 4 4-4 4m6 1h8",
	edit: "M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z",
	test: "M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.4-2l-5-10V3",
	pr: "M6 3v12m0 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 0v3a6 6 0 0 1-6 6H9",
} as const;

export type TraceIcon = keyof typeof TRACE_ICONS;

export const INSTALL_OUTPUT = `$ pnpm install
Lockfile is up to date, resolution step is skipped
Packages: +3 -1
Progress: resolved 412, reused 409, downloaded 3, added 3, done
Done in 2.4s`;
