"use client";

import { Ridgelines } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function RidgelinesDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof Ridgelines>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
			<Ridgelines
				position="absolute"
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
				rows={Number(props.rows ?? 30)}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						Hear the signal
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
						Live audio analysis for every stream, with no plugins to install.
					</p>
				</div>
			</Ridgelines>
		</div>
	);
}
