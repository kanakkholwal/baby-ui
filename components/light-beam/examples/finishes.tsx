import { LightBeam } from "@baby-ui/components/react/light-beam";

const FINISHES = ["smooth", "grain", "dots"] as const;

export default function LightBeamFinishes() {
	return (
		<div className="grid w-full gap-3 sm:grid-cols-3">
			{FINISHES.map((variant) => (
				<div key={variant} className="relative h-44 overflow-hidden rounded-xl">
					<LightBeam variant={variant} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{variant}
						</span>
					</LightBeam>
				</div>
			))}
		</div>
	);
}
