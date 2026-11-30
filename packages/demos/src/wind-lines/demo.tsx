"use client";

import { WindLines } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function WindLinesDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof WindLines>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
			<WindLines
				position="absolute"
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
				lanes={Number(props.lanes ?? 15)}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						Forecasts that move with the weather
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
						Hourly wind, rain and pressure for any coordinate on the map.
					</p>
				</div>
			</WindLines>
		</div>
	);
}
