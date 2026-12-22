<script lang="ts">
import {
	ToolChips,
	ToolChipsBody,
	ToolChipsDiff,
	ToolChipsDiffs,
	ToolChipsHeader,
	ToolChipsStep,
	ToolChipsStepChip,
	ToolChipsStepDetail,
	ToolChipsStepLabel,
	ToolChipsStepLine,
	ToolChipsSteps,
	ToolChipsStepTrigger,
} from "@baby-ui/svelte";
</script>

<ToolChips>
	<ToolChipsHeader>Ran 1 tool</ToolChipsHeader>
	<ToolChipsBody>
		<ToolChipsSteps>
			<ToolChipsStep value="read" status="done">
				<ToolChipsStepTrigger>
					<ToolChipsStepLabel>Read</ToolChipsStepLabel>
					<ToolChipsStepChip class="font-mono">config.ts</ToolChipsStepChip>
				</ToolChipsStepTrigger>
				<ToolChipsStepDetail>
					<ToolChipsStepLine>212 lines</ToolChipsStepLine>
				</ToolChipsStepDetail>
			</ToolChipsStep>
		</ToolChipsSteps>
		<ToolChipsDiffs>
			<ToolChipsDiff file="config.ts" added={4} removed={1} />
		</ToolChipsDiffs>
	</ToolChipsBody>
</ToolChips>
