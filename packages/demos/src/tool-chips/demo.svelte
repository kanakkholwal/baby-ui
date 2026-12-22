<script lang="ts">
import {
	Button,
	ToolChips,
	ToolChipsBody,
	ToolChipsDiff,
	ToolChipsDiffs,
	ToolChipsHeader,
	ToolChipsMore,
	ToolChipsStep,
	ToolChipsStepChip,
	ToolChipsStepDetail,
	ToolChipsStepLabel,
	ToolChipsStepLine,
	ToolChipsSteps,
	ToolChipsStepTrigger,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";
import { TOOL_RUN as run } from "../data/tool-chips";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof ToolChips>>(props));
let take = $state(0);
let running = $state(true);
let value = $state<string[]>(["write"]);
const last = run.steps.length - 1;

// The demo streams its last step: it runs for 1.6s, then lands. A real run sets status from events.
$effect(() => {
	void take;
	running = true;
	const timer = setTimeout(() => (running = false), 1600);
	return () => clearTimeout(timer);
});
</script>

<div class="grid w-full justify-items-center gap-4">
	{#key take}
		<ToolChips variant={p.variant} size={p.size} bind:value>
			<ToolChipsHeader status={running ? "running" : "done"}>{running ? run.running : run.done}</ToolChipsHeader>
			<ToolChipsBody>
				<ToolChipsSteps>
					{#each run.steps as step, index (step.value)}
						<ToolChipsStep value={step.value} {index} status={running && index === last ? "running" : "done"}>
							<ToolChipsStepTrigger>
								<ToolChipsStepLabel>{step.label}</ToolChipsStepLabel>
								<ToolChipsStepChip class={step.mono ? "font-mono" : undefined}>{step.chip}</ToolChipsStepChip>
							</ToolChipsStepTrigger>
							<ToolChipsStepDetail class={step.mono ? "font-mono" : undefined}>
								{#each step.lines as line (line.text)}
									<ToolChipsStepLine tone={line.tone}>{line.text}</ToolChipsStepLine>
								{/each}
							</ToolChipsStepDetail>
						</ToolChipsStep>
					{/each}
				</ToolChipsSteps>
				<ToolChipsDiffs>
					{#each run.diffs as diff, index (diff.file)}
						<ToolChipsDiff
							file={diff.file}
							added={diff.added}
							removed={diff.removed}
							lines={diff.lines}
							index={run.steps.length + index}
						/>
					{/each}
					<ToolChipsMore>{run.more(run.hiddenFiles)}</ToolChipsMore>
				</ToolChipsDiffs>
			</ToolChipsBody>
		</ToolChips>
	{/key}
	<Button size="sm" variant="ghost" onclick={() => take++}>{run.replay}</Button>
</div>
