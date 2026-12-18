import { Button } from "@baby-ui/components/react/button";
import { FlutedGlass } from "@baby-ui/components/react/fluted-glass";

export default function FlutedGlassHero() {
	return (
		<div className="relative h-96 w-full overflow-hidden rounded-2xl">
			<FlutedGlass>
				<div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
					<h2 className="max-w-md text-balance font-semibold text-3xl text-foreground tracking-tight">
						Ship the release notes your team actually reads
					</h2>
					<Button>Start writing</Button>
				</div>
			</FlutedGlass>
		</div>
	);
}
