import { WovenGradient } from "@baby-ui/components/react/woven-gradient";

const FINISHES = ["smooth", "grain", "dots"] as const;

export default function WovenGradientFinishes() {
	return (
		<div className="grid w-full gap-3 sm:grid-cols-3">
			{FINISHES.map((variant) => (
				<div key={variant} className="relative h-44 overflow-hidden rounded-xl">
					<WovenGradient variant={variant} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{variant}
						</span>
					</WovenGradient>
				</div>
			))}
		</div>
	);
}
