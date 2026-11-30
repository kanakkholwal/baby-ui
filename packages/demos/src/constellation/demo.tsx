"use client";

import { Constellation } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function ConstellationDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof Constellation>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
			<Constellation
				position="absolute"
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
				count={Number(props.count ?? 64)}
				reach={Number(props.reach ?? 170)}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						Every service, one graph
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
						Trace a request across forty services without opening a single log.
					</p>
				</div>
			</Constellation>
		</div>
	);
}
