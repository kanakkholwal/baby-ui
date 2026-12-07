"use client";

import {
	CardStack,
	CardStackControls,
	CardStackDecide,
	CardStackUndo,
} from "@baby-ui/react";
import type { ComponentProps } from "react";
import { DESTINATIONS } from "../data/card-stack";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

const BIG = "size-14 [&_svg]:size-6";

const Glyph = ({ d }: { d: string }) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden
	>
		<path d={d} />
	</svg>
);

export function CardStackDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof CardStack>>(props);
	return (
		<CardStack
			items={DESTINATIONS}
			getKey={(item) => item.city}
			getLabel={(item) => item.city}
			labels={{ left: "Skip", right: "Shortlist" }}
			outcomes={{ left: "skipped", right: "shortlisted" }}
			label="Destinations"
			variant={p.variant ?? "stack"}
			size={p.size ?? "default"}
			buttons={false}
			renderCard={(item) => (
				<div className="flex h-full flex-col">
					<img
						src={item.image}
						alt=""
						className="min-h-0 w-full flex-1 object-cover"
						draggable={false}
					/>
					<div className="p-4">
						<p className="font-medium text-foreground">{item.city}</p>
						<p className="text-muted-foreground text-sm">
							{item.country} · {item.note}
						</p>
					</div>
				</div>
			)}
		>
			{(p.buttons ?? true) && (
				<CardStackControls className="items-center gap-4">
					<CardStackDecide
						side="left"
						variant="outline"
						size="icon-xl"
						roundness="full"
						className={`${BIG} text-destructive-strong`}
						aria-label="Skip"
					>
						<Glyph d="M18 6 6 18M6 6l12 12" />
					</CardStackDecide>
					<CardStackUndo
						variant="secondary"
						size="icon-xl"
						roundness="full"
						className={BIG}
						aria-label="Undo"
					>
						<Glyph d="M5 12a7 7 0 1 0 2.1-5M5 5v4h4" />
					</CardStackUndo>
					<CardStackDecide
						side="right"
						size="icon-xl"
						roundness="full"
						className={BIG}
						aria-label="Shortlist"
					>
						<Glyph d="M12 19s-6.5-4-6.5-9A3.5 3.5 0 0 1 12 7.8 3.5 3.5 0 0 1 18.5 10c0 5-6.5 9-6.5 9Z" />
					</CardStackDecide>
				</CardStackControls>
			)}
		</CardStack>
	);
}
