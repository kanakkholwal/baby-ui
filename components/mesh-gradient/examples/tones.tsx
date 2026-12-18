import { MeshGradient } from "@baby-ui/components/react/mesh-gradient";

const TONES = ["chart", "accent", "sunset", "mono"] as const;

export default function MeshGradientTones() {
	return (
		<div className="grid w-full grid-cols-2 gap-3">
			{TONES.map((tone) => (
				<div key={tone} className="relative h-36 overflow-hidden rounded-xl">
					<MeshGradient tone={tone} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{tone}
						</span>
					</MeshGradient>
				</div>
			))}
		</div>
	);
}
