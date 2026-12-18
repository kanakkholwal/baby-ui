import { WovenGradient } from "@baby-ui/components/react/woven-gradient";

const TONES = ["indigo", "wine", "moss", "mono"] as const;

export default function WovenGradientTones() {
	return (
		<div className="grid w-full grid-cols-2 gap-3">
			{TONES.map((tone) => (
				<div key={tone} className="relative h-36 overflow-hidden rounded-xl">
					<WovenGradient tone={tone} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{tone}
						</span>
					</WovenGradient>
				</div>
			))}
		</div>
	);
}
