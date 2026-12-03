import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/react/rim-light";

const TONES = ["iridescent", "primary"] as const;

export default function RimLightTones() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-4">
			{TONES.map((tone) => (
				<RimLight key={tone} className="bg-card">
					<RimLightBeam tone={tone} />
					<RimLightContent className="flex h-12 items-center px-5 text-sm">
						{tone}
					</RimLightContent>
				</RimLight>
			))}
		</div>
	);
}
