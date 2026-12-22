import { tv, type VariantProps } from "tailwind-variants";

export const toolChips = tv({
	slots: {
		root: "w-full text-xs",
		header: [
			"group/run flex w-full min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-start text-muted-foreground outline-none",
			"transition-[color,background-color] duration-(--duration-instant) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
		],
		headerLabel: "min-w-0 flex-1 truncate font-medium tabular-nums",
		chevron:
			"size-3 shrink-0 -rotate-90 transition-[rotate] duration-(--duration-exit) ease-(--ease-ui-out) group-data-[panel-open]/run:rotate-0 group-data-[state=open]/run:rotate-0 group-data-[panel-open]/run:duration-(--duration-overlay) motion-reduce:transition-none",
		// The run folds on grid rows, as every collapsible does.
		panel:
			"grid grid-rows-[0fr] transition-[grid-template-rows] duration-(--duration-dropdown) ease-(--ease-out-quad) data-[open]:grid-rows-[1fr] data-[state=open]:grid-rows-[1fr] data-[open]:duration-(--duration-collapse) data-[state=open]:duration-(--duration-collapse) motion-reduce:transition-none",
		panelInner: "min-h-0 overflow-hidden",
		body: "grid gap-2",
		steps: "grid gap-px",
		// Rows enter with the shared fade-up, 30ms apart, so a streamed step arrives the same way.
		step: "card-fade-up [animation-delay:calc(var(--tool-index,0)*30ms)] motion-reduce:animate-none",
		stepTrigger: [
			"group/step flex h-8 w-full min-w-0 items-center gap-2 rounded-lg px-2 text-start outline-none",
			"transition-[background-color,scale] duration-(--duration-instant) ease-(--ease-out-quart) hover:bg-foreground/[0.06] focus-visible:ring-2 focus-visible:ring-ring active:scale-(--press-scale-row)",
			"data-[panel-open]:not-hover:bg-foreground/[0.035] data-[state=open]:not-hover:bg-foreground/[0.035] motion-reduce:transition-none",
		],
		// The status mark: a spinner while running, a drawn check when done, a cross on error.
		mark: "relative grid size-4 shrink-0 place-items-center text-muted-foreground [&_svg]:size-3.5",
		label: "shrink-0 font-medium text-foreground",
		// A running step's label shimmers; everything else reads still.
		labelRunning: "reasoning-shimmer motion-reduce:animate-none",
		chip: "inline-flex h-5 min-w-0 items-center truncate rounded-md bg-foreground/[0.05] px-1.5 text-muted-foreground",
		stepChevron:
			"ms-auto size-3 shrink-0 text-muted-foreground opacity-0 transition-[opacity,rotate] duration-(--duration-instant) ease-(--ease-ui-out) group-hover/step:opacity-100 group-focus-visible/step:opacity-100 group-data-[panel-open]/step:rotate-90 group-data-[panel-open]/step:opacity-100 group-data-[state=open]/step:rotate-90 group-data-[state=open]/step:opacity-100 motion-reduce:transition-none",
		stepPanel:
			"grid grid-rows-[0fr] transition-[grid-template-rows] duration-(--duration-dropdown) ease-(--ease-out-quad) data-[open]:grid-rows-[1fr] data-[state=open]:grid-rows-[1fr] data-[open]:duration-(--duration-collapse) data-[state=open]:duration-(--duration-collapse) motion-reduce:transition-none",
		// A hairline guide hangs from the status mark's centre.
		detail: "ms-4 grid gap-0.5 border-border/70 border-s py-1.5 ps-3.5",
		line: "truncate text-muted-foreground leading-relaxed data-[tone=add]:text-success-strong data-[tone=del]:text-destructive-strong",
		diffs: "flex max-w-full flex-wrap gap-1.5",
		diff: [
			"card-fade-up inline-flex h-6 max-w-full items-center gap-1.5 rounded-full bg-foreground/[0.05] px-2.5 font-mono outline-none [animation-delay:calc(var(--tool-index,0)*30ms)]",
			"transition-[background-color,scale] duration-(--duration-instant) ease-(--ease-out-quart) hover:bg-foreground/[0.08] focus-visible:ring-2 focus-visible:ring-ring active:scale-(--press-scale-sm) data-[popup-open]:bg-foreground/[0.08] data-[state=open]:bg-foreground/[0.08] motion-reduce:transition-none motion-reduce:animate-none",
		],
		diffFile: "min-w-0 truncate text-foreground",
		added: "shrink-0 text-success-strong tabular-nums",
		removed: "shrink-0 text-destructive-strong tabular-nums",
		more: "inline-flex h-6 items-center px-1.5 font-mono text-muted-foreground",
		preview: "w-72 p-0",
		previewHead:
			"flex items-center justify-between gap-3 border-border/60 border-b px-3 py-2 font-mono text-xs",
		previewBody: "py-1 font-mono text-xs leading-[1.8]",
		previewLine: [
			"flex gap-2 whitespace-pre px-3 text-muted-foreground",
			"data-[tone=add]:bg-success/10 data-[tone=add]:text-success-strong data-[tone=del]:bg-destructive/10 data-[tone=del]:text-destructive-strong",
		],
	},
	variants: {
		/** `framed` holds the steps in a card rim with the header and diffs on the rim; `plain` sits in the thread. */
		variant: {
			framed: {
				root: "rounded-2xl bg-card p-1",
				header: "px-3 py-2 hover:bg-transparent",
				body: "gap-0",
				steps: "rounded-[calc(var(--radius-2xl)-0.25rem)] bg-background p-1",
				diffs: "px-2 pt-2 pb-1.5",
			},
			plain: {
				header: "-mx-2 w-[calc(100%+1rem)] hover:bg-foreground/[0.04]",
				steps: "-mx-2",
				diffs: "pt-1",
			},
		},
		size: {
			sm: { root: "max-w-64" },
			default: { root: "max-w-80" },
			lg: { root: "max-w-96" },
		},
	},
	defaultVariants: { variant: "framed", size: "default" },
});

export type ToolChipsVariant = NonNullable<VariantProps<typeof toolChips>["variant"]>;
export type ToolChipsSize = NonNullable<VariantProps<typeof toolChips>["size"]>;
/** Where a tool call is: a spinner while running, a drawn check when done, a cross on error. */
export type ToolChipsStepStatus = "running" | "done" | "error";
export type ToolChipsLineTone = "add" | "del" | "ctx";
export type ToolDiffLine = { text: string; tone: ToolChipsLineTone };
