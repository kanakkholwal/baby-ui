"use client";

import { DappledLight } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function DappledLightDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof DappledLight>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl">
			<DappledLight
				position="absolute"
				tone={p.tone ?? "mint"}
				speed={p.speed ?? "normal"}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						Work from the shade
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-sm text-white/75">
						Offline-first notes that sync the moment you are back in range.
					</p>
				</div>
			</DappledLight>
		</div>
	);
}
