<script lang="ts">
import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFooter,
} from "@baby-ui/components/svelte/code-block";

// Failed tool output: destructive, small, with floating actions and a footer.
const LOG = `$ pnpm build
vite v7.1.4 building for production...
✓ 412 modules transformed.
error during build:
[vite]: Rollup failed to resolve import "zod" from "src/lib/schema.ts".`;
</script>

<CodeBlock variant="destructive" size="sm" class="max-w-xl">
	<CodeBlockActions>
		<CodeBlockCopyButton value={LOG} />
	</CodeBlockActions>
	<CodeBlockContent code={LOG} wrap />
	<CodeBlockFooter class="text-xs">Exited with code 1 after 4.2 s</CodeBlockFooter>
</CodeBlock>
