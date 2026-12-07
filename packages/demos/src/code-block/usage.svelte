<script lang="ts">
import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@baby-ui/svelte";

const code = ["export function add(a: number, b: number) {", "\treturn a + b;", "}"].join(
	"\n",
);
</script>

<CodeBlock>
	<CodeBlockHeader>
		<CodeBlockTitle>lib/add.ts</CodeBlockTitle>
		<CodeBlockActions>
			<CodeBlockCopyButton value={code} />
		</CodeBlockActions>
	</CodeBlockHeader>
	<CodeBlockContent {code} lineNumbers />
</CodeBlock>
