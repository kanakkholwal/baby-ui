"use client";

import {
	Badge,
	Button,
	ExpandableCard,
	ExpandableCardAside,
	ExpandableCardContent,
	ExpandableCardDescription,
	ExpandableCardFooter,
	ExpandableCardMedia,
	ExpandableCardText,
	ExpandableCardTitle,
	ExpandableCardTrigger,
	TextTransition,
} from "@baby-ui/react";
import { type ComponentProps, useEffect, useState } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

const PHASES = ["Queued", "Building · 18s", "Ready in 42s · 3 checks passed"];

export function ExpandableCardDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof ExpandableCard>>(props);
	const [phase, setPhase] = useState(PHASES.length - 1);

	// The demo plays a redeploy; the card only shows what it is given.
	useEffect(() => {
		if (phase === PHASES.length - 1) return;
		const id = setTimeout(() => setPhase(phase + 1), 1800);
		return () => clearTimeout(id);
	}, [phase]);

	const ready = phase === PHASES.length - 1;
	return (
		<ExpandableCard width={340} expandedWidth={440} variant={p.variant} size={p.size}>
			<ExpandableCardTrigger>
				<ExpandableCardMedia>
					<svg
						aria-hidden
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.75"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M12 3 21 19H3L12 3Z" />
					</svg>
				</ExpandableCardMedia>
				<ExpandableCardText>
					<ExpandableCardTitle>Production deploy</ExpandableCardTitle>
					<ExpandableCardDescription>
						<TextTransition text={PHASES[phase] ?? ""} variant="shared-axis-y" />
					</ExpandableCardDescription>
				</ExpandableCardText>
				<ExpandableCardAside>
					<Badge variant={ready ? "success" : "secondary"} size="sm" dot>
						{ready ? "Live" : "Deploying"}
					</Badge>
				</ExpandableCardAside>
			</ExpandableCardTrigger>
			<ExpandableCardContent>
				<dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
					<dt>Branch</dt>
					<dd className="text-foreground">main</dd>
					<dt>Commit</dt>
					<dd className="font-mono text-foreground text-xs leading-5">8f3c21a</dd>
					<dt>Regions</dt>
					<dd className="text-foreground">Frankfurt, Virginia</dd>
				</dl>
				<ExpandableCardFooter>
					<Button
						size="sm"
						variant="secondary"
						disabled={!ready}
						onClick={() => setPhase(0)}
					>
						Redeploy
					</Button>
				</ExpandableCardFooter>
			</ExpandableCardContent>
		</ExpandableCard>
	);
}
