"use client";

import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@baby-ui/react";
import type { ComponentProps } from "react";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

const CODE = `import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";

export function Snippet({ code }: { code: string }) {
	return (
		<CodeBlock>
			<CodeBlockContent lineNumbers>{code}</CodeBlockContent>
		</CodeBlock>
	);
}
`;

export function CodeBlockDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof CodeBlock>>(props);
	return (
		<CodeBlock variant={p.variant} size={p.size} className="max-w-xl">
			<CodeBlockHeader>
				<CodeBlockTitle className="font-mono">components/snippet.tsx</CodeBlockTitle>
				<CodeBlockActions>
					<CodeBlockCopyButton value={CODE} />
				</CodeBlockActions>
			</CodeBlockHeader>
			<CodeBlockContent lineNumbers>{CODE}</CodeBlockContent>
		</CodeBlock>
	);
}
