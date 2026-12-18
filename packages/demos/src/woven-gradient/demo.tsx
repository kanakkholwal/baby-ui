"use client";

import { WovenGradient } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function WovenGradientDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof WovenGradient>>(props);
	return (
		<div className="relative h-80 w-full max-w-2xl overflow-hidden rounded-xl">
			<WovenGradient
				variant={p.variant ?? "smooth"}
				tone={p.tone ?? "indigo"}
				speed={p.speed ?? "normal"}
				intensity={p.intensity ?? 1}
				interactive={p.interactive ?? true}
			>
				<div className="grid size-full place-items-center">
					<p className="font-semibold text-2xl text-foreground">Built on baby ui</p>
				</div>
			</WovenGradient>
		</div>
	);
}
