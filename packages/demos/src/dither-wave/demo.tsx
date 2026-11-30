"use client";

import { DitherWave } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function DitherWaveDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof DitherWave>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
			<DitherWave
				position="absolute"
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
			>
				<div className="flex flex-col items-center px-6 pt-16 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight sm:text-5xl">
						Ship on the next tide
					</h2>
					<p className="mt-4 max-w-sm text-pretty text-sm opacity-85">
						Preview deploys for every branch, promoted to production with one click.
					</p>
				</div>
			</DitherWave>
		</div>
	);
}
