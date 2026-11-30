"use client";

import { HorizonGrid } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function HorizonGridDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof HorizonGrid>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
			<HorizonGrid
				position="absolute"
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
				horizon={Number(props.horizon ?? 0.44)}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						The road is already built
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
						Routing, caching and edge functions, configured before your first deploy.
					</p>
				</div>
			</HorizonGrid>
		</div>
	);
}
