"use client";

import { HalftoneField } from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

export function HalftoneFieldDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof HalftoneField>>(props);
	return (
		<div className="relative h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl bg-background">
			<HalftoneField
				position="absolute"
				variant={p.variant ?? "ripple"}
				tone={p.tone ?? "primary"}
				speed={p.speed ?? "normal"}
				cells={props.cells === undefined ? undefined : Number(props.cells)}
			>
				<div className="px-6 text-center">
					<h2 className="text-balance font-medium text-4xl tracking-tight">
						Print-ready from the first draft
					</h2>
					<p className="mx-auto mt-3 max-w-xs text-pretty text-muted-foreground text-sm">
						Colour profiles, bleed and crop marks handled before you export.
					</p>
				</div>
			</HalftoneField>
		</div>
	);
}
