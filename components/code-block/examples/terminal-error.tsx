import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFooter,
} from "@baby-ui/components/react/code-block";

const LOG = `$ pnpm build
vite v7.1.4 building for production...
✓ 412 modules transformed.
error during build:
[vite]: Rollup failed to resolve import "zod" from "src/lib/schema.ts".`;

/** Failed tool output: destructive, small, with floating actions and a footer. */
export default function TerminalError() {
	return (
		<CodeBlock variant="destructive" size="sm" className="max-w-xl">
			<CodeBlockActions>
				<CodeBlockCopyButton value={LOG} />
			</CodeBlockActions>
			<CodeBlockContent wrap>{LOG}</CodeBlockContent>
			<CodeBlockFooter className="text-xs">
				Exited with code 1 after 4.2 s
			</CodeBlockFooter>
		</CodeBlock>
	);
}
