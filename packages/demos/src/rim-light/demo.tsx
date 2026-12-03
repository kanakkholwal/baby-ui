"use client";

import { RimLight, RimLightBeam, RimLightContent, ShimmerText } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function RimLightDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof RimLight>>(props);
	const b = controlProps<ComponentProps<typeof RimLightBeam>>(props);
	const active = p.active ?? true;
	return (
		<RimLight active={active} variant={p.variant} className="w-full max-w-md">
			<RimLightBeam
				tone={b.tone}
				speed={Number(props.speed ?? 4.5)}
				arc={Number(props.arc ?? 120)}
				line={Number(props.line ?? 2.5)}
				bloom={Number(props.bloom ?? 16)}
				bloomStrength={Number(props.bloomStrength ?? 0.3)}
				intensity={Number(props.intensity ?? 0.7)}
				taper={Number(props.taper ?? 0)}
				reverse={b.reverse ?? false}
			/>
			<RimLightContent className="flex h-13 items-center px-5 text-sm">
				{active ? (
					<ShimmerText text="Agent is working..." />
				) : (
					<span className="text-muted-foreground">Ask the agent to do something...</span>
				)}
			</RimLightContent>
		</RimLight>
	);
}
