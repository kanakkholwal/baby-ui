import { Button } from "@baby-ui/components/react/button";
import { GlassRibbons } from "@baby-ui/components/react/glass-ribbons";

export default function GlassRibbonsHero() {
	return (
		<div className="relative h-96 w-full overflow-hidden rounded-2xl">
			<GlassRibbons>
				<div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
					<h2 className="max-w-md text-balance font-semibold text-3xl text-foreground tracking-tight">
						Ship the release notes your team actually reads
					</h2>
					<Button>Start writing</Button>
				</div>
			</GlassRibbons>
		</div>
	);
}
