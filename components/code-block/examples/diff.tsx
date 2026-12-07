import {
	CodeBlock,
	CodeBlockContent,
	CodeBlockHeader,
	CodeBlockLine,
	type CodeBlockLineVariant,
	CodeBlockTitle,
} from "@baby-ui/components/react/code-block";

const LINES: { text: string; variant?: CodeBlockLineVariant }[] = [
	{ text: "export function retry(fn: () => Promise<Response>) {" },
	{ text: "\treturn fn().catch(() => fn());", variant: "removed" },
	{ text: "\treturn withBackoff(fn, { attempts: 3, base: 200 });", variant: "added" },
	{ text: "}" },
];

export default function Diff() {
	return (
		<CodeBlock className="max-w-xl">
			<CodeBlockHeader>
				<CodeBlockTitle className="font-mono">lib/retry.ts</CodeBlockTitle>
			</CodeBlockHeader>
			<CodeBlockContent lineNumbers startLine={12}>
				{LINES.map((line) => (
					<CodeBlockLine key={line.text} variant={line.variant}>
						{line.text}
					</CodeBlockLine>
				))}
			</CodeBlockContent>
		</CodeBlock>
	);
}
