"use client";

import {
	CodeBlock,
	CodeBlockContent,
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";
import { type TraceIcon as Icon, INSTALL_OUTPUT, TRACE_ICONS } from "../data/trace";

type Props = Record<string, unknown>;

function Glyph({ name }: { name: Icon }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d={TRACE_ICONS[name]} />
		</svg>
	);
}

export function TraceDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof Trace>>(props);
	return (
		<Trace variant={p.variant} className="max-w-md">
			<TraceLine>
				<TraceIcon>
					<Glyph name="search" />
				</TraceIcon>
				<TraceTitle>Searched for minimumReleaseAge</TraceTitle>
				<TraceDescription>4 results</TraceDescription>
			</TraceLine>
			<TraceLine>
				<TraceIcon>
					<Glyph name="file" />
				</TraceIcon>
				<TraceTitle>Read pnpm-workspace.yaml</TraceTitle>
			</TraceLine>
			<TraceCollapsible>
				<TraceCollapsibleTrigger>
					<TraceLine>
						<TraceIcon>
							<Glyph name="terminal" />
						</TraceIcon>
						<TraceTitle>Ran pnpm install</TraceTitle>
						<TraceDescription>2.4s</TraceDescription>
					</TraceLine>
				</TraceCollapsibleTrigger>
				<TraceCollapsibleContent>
					<CodeBlock size="sm">
						<CodeBlockContent>{INSTALL_OUTPUT}</CodeBlockContent>
					</CodeBlock>
				</TraceCollapsibleContent>
			</TraceCollapsible>
			<TraceLine>
				<TraceIcon>
					<Glyph name="edit" />
				</TraceIcon>
				<TraceTitle>Edited pnpm-workspace.yaml</TraceTitle>
				<TraceDescription>+2 −1</TraceDescription>
			</TraceLine>
			<TraceLine status="running">
				<TraceIcon>
					<Glyph name="test" />
				</TraceIcon>
				<TraceTitle>Running the test suite</TraceTitle>
			</TraceLine>
			<TraceLine status="pending">
				<TraceIcon>
					<Glyph name="pr" />
				</TraceIcon>
				<TraceTitle>Open a pull request</TraceTitle>
			</TraceLine>
		</Trace>
	);
}
