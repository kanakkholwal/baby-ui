"use client";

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
} from "@baby-ui/react";
import { type ComponentProps, useEffect, useState } from "react";
import { controlProps } from "../data/preview-props";
import { TOOL_RUN as run } from "../data/tool-chips";

// The demo streams its last step: it runs for 1.6s, then lands. A real run sets status from events.
export function ToolChipsDemo({ props }: { props: Record<string, unknown> }) {
	const p = controlProps<ComponentProps<typeof ToolChips>>(props);
	const [take, setTake] = useState(0);
	const [running, setRunning] = useState(true);
	const [value, setValue] = useState<string[]>(["write"]);
	useEffect(() => {
		setRunning(true);
		const timer = setTimeout(() => setRunning(false), 1600);
		return () => clearTimeout(timer);
	}, [take]);
	const last = run.steps.length - 1;
	return (
		<div className="grid w-full justify-items-center gap-4">
			<ToolChips
				key={take}
				variant={p.variant}
				size={p.size}
				value={value}
				onValueChange={setValue}
			>
				<ToolChipsHeader status={running ? "running" : "done"}>
					{running ? run.running : run.done}
				</ToolChipsHeader>
				<ToolChipsBody>
					<ToolChipsSteps>
						{run.steps.map((step, index) => (
							<ToolChipsStep
								key={step.value}
								value={step.value}
								index={index}
								status={running && index === last ? "running" : "done"}
							>
								<ToolChipsStepTrigger>
									<ToolChipsStepLabel>{step.label}</ToolChipsStepLabel>
									<ToolChipsStepChip className={step.mono ? "font-mono" : undefined}>
										{step.chip}
									</ToolChipsStepChip>
								</ToolChipsStepTrigger>
								<ToolChipsStepDetail className={step.mono ? "font-mono" : undefined}>
									{step.lines.map((line) => (
										<ToolChipsStepLine key={line.text} tone={line.tone}>
											{line.text}
										</ToolChipsStepLine>
									))}
								</ToolChipsStepDetail>
							</ToolChipsStep>
						))}
					</ToolChipsSteps>
					<ToolChipsDiffs>
						{run.diffs.map((diff, index) => (
							<ToolChipsDiff
								key={diff.file}
								file={diff.file}
								added={diff.added}
								removed={diff.removed}
								lines={diff.lines}
								index={run.steps.length + index}
							/>
						))}
						<ToolChipsMore>{run.more(run.hiddenFiles)}</ToolChipsMore>
					</ToolChipsDiffs>
				</ToolChipsBody>
			</ToolChips>
			<Button size="sm" variant="ghost" onClick={() => setTake((n) => n + 1)}>
				{run.replay}
			</Button>
		</div>
	);
}
