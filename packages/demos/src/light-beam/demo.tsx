"use client";

import { LightBeam } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function LightBeamDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof LightBeam>>(props);
	return (
		<div className="relative h-80 w-full max-w-2xl overflow-hidden rounded-xl">
			<LightBeam
				variant={p.variant ?? "smooth"}
				prism={p.prism ?? false}
				tone={p.tone ?? "ice"}
				speed={p.speed ?? "normal"}
				intensity={p.intensity ?? 1}
				interactive={p.interactive ?? true}
			>
				<div className="grid size-full place-items-center">
					<p className="font-semibold text-2xl text-foreground">Built on baby ui</p>
				</div>
			</LightBeam>
		</div>
	);
}
