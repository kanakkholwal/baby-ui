"use client";

import { GlassRibbons } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function GlassRibbonsDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof GlassRibbons>>(props);
	return (
		<div className="relative h-80 w-full max-w-2xl overflow-hidden rounded-xl">
			<GlassRibbons
				variant={p.variant ?? "smooth"}
				tone={p.tone ?? "aurora"}
				speed={p.speed ?? "normal"}
				intensity={p.intensity ?? 1}
				interactive={p.interactive ?? true}
			>
				<div className="grid size-full place-items-center">
					<p className="font-semibold text-2xl text-foreground">Built on baby ui</p>
				</div>
			</GlassRibbons>
		</div>
	);
}
