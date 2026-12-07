<script lang="ts">
import {
	CodeBlock,
	CodeBlockContent,
	CodeBlockHeader,
	CodeBlockLine,
	type CodeBlockLineVariant,
	CodeBlockTitle,
} from "@baby-ui/components/svelte/code-block";

const LINES: { text: string; variant?: CodeBlockLineVariant }[] = [
	{ text: "export function retry(fn: () => Promise<Response>) {" },
	{ text: "\treturn fn().catch(() => fn());", variant: "removed" },
	{ text: "\treturn withBackoff(fn, { attempts: 3, base: 200 });", variant: "added" },
	{ text: "}" },
];
</script>

<CodeBlock class="max-w-xl">
	<CodeBlockHeader>
		<CodeBlockTitle class="font-mono">lib/retry.ts</CodeBlockTitle>
	</CodeBlockHeader>
	<CodeBlockContent lineNumbers startLine={12}>
		{#each LINES as line (line.text)}
			<CodeBlockLine code={line.text} variant={line.variant} />
		{/each}
	</CodeBlockContent>
</CodeBlock>
