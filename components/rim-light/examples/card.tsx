import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/react/rim-light";

export default function RimLightCard() {
	return (
		<RimLight radius={16} className="bg-card w-full max-w-xs">
			<RimLightBeam tone="primary" arc={160} speed={6} taper={0.5} />
			<RimLightContent className="flex flex-col gap-1 p-5">
				<span className="font-medium text-sm">Indexing repository</span>
				<span className="text-muted-foreground text-sm">Reading 1,204 files</span>
			</RimLightContent>
		</RimLight>
	);
}
