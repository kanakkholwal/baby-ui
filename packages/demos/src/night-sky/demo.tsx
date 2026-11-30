"use client";

import { NightSky } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function NightSkyDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof NightSky>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl">
			<NightSky
				position="absolute"
				variant={p.variant ?? "stars"}
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						Launch window opens at dusk
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-sm text-white/70">
						Satellite telemetry, streamed live from pad to orbit.
					</p>
				</div>
			</NightSky>
		</div>
	);
}
