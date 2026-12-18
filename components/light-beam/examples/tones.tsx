import { LightBeam } from "@baby-ui/components/react/light-beam";

const TONES = ["ice", "solar", "violet", "mono"] as const;

export default function LightBeamTones() {
	return (
		<div className="grid w-full grid-cols-2 gap-3">
			{TONES.map((tone) => (
				<div key={tone} className="relative h-36 overflow-hidden rounded-xl">
					<LightBeam tone={tone} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{tone}
						</span>
					</LightBeam>
				</div>
			))}
		</div>
	);
}
