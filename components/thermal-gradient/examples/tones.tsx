import { ThermalGradient } from "@baby-ui/components/react/thermal-gradient";

const TONES = ["infrared", "ember", "night", "mono"] as const;

export default function ThermalGradientTones() {
	return (
		<div className="grid w-full grid-cols-2 gap-3">
			{TONES.map((tone) => (
				<div key={tone} className="relative h-36 overflow-hidden rounded-xl">
					<ThermalGradient tone={tone} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{tone}
						</span>
					</ThermalGradient>
				</div>
			))}
		</div>
	);
}
