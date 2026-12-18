import { GlassRibbons } from "@baby-ui/components/react/glass-ribbons";

const TONES = ["aurora", "ember", "rose", "mono"] as const;

export default function GlassRibbonsTones() {
	return (
		<div className="grid w-full grid-cols-2 gap-3">
			{TONES.map((tone) => (
				<div key={tone} className="relative h-36 overflow-hidden rounded-xl">
					<GlassRibbons tone={tone} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{tone}
						</span>
					</GlassRibbons>
				</div>
			))}
		</div>
	);
}
