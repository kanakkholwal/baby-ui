import { FlutedGlass } from "@baby-ui/components/react/fluted-glass";

const TONES = ["ocean", "sunset", "orchid", "mono"] as const;

export default function FlutedGlassTones() {
	return (
		<div className="grid w-full grid-cols-2 gap-3">
			{TONES.map((tone) => (
				<div key={tone} className="relative h-36 overflow-hidden rounded-xl">
					<FlutedGlass tone={tone} interactive={false}>
						<span className="absolute bottom-2 left-3 font-medium text-foreground text-xs">
							{tone}
						</span>
					</FlutedGlass>
				</div>
			))}
		</div>
	);
}
