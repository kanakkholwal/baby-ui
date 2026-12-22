<script lang="ts">
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import type { ToolChipsLineTone } from "../variants";
import { toolChipsState } from "./context";

let {
	tone = "ctx",
	class: classProp,
	children,
	...rest
}: HTMLAttributes<HTMLSpanElement> & {
	tone?: ToolChipsLineTone;
	children?: Snippet;
} = $props();
const run = toolChipsState("ToolChipsStepLine");
</script>

<span {...rest} data-slot="tool-chips-step-line" data-tone={tone} class={cn(run.styles.line(), classProp)}>
	{@render children?.()}
</span>
