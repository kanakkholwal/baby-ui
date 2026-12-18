import { MeshGradient } from "@baby-ui/components/react/mesh-gradient";

const FINISHES = ["smooth", "grain", "dots"] as const;

export default function MeshGradientFinishes() {
	return (
		<div className="grid w-full gap-3 sm:grid-cols-3">
			{FINISHES.map((variant) => (
				<div key={variant} className="relative h-44 overflow-hidden rounded-xl">
					<MeshGradient variant={variant} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{variant}
						</span>
					</MeshGradient>
				</div>
			))}
		</div>
	);
}
