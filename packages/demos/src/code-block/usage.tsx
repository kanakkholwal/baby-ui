import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@baby-ui/react";

const code = ["export function add(a: number, b: number) {", "\treturn a + b;", "}"].join(
	"\n",
);

export function Example() {
	return (
		<CodeBlock>
			<CodeBlockHeader>
				<CodeBlockTitle>lib/add.ts</CodeBlockTitle>
				<CodeBlockActions>
					<CodeBlockCopyButton value={code} />
				</CodeBlockActions>
			</CodeBlockHeader>
			<CodeBlockContent lineNumbers>{code}</CodeBlockContent>
		</CodeBlock>
	);
}
