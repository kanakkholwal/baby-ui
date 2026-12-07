<script lang="ts">
import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof CodeBlock>>(props));

const CODE = `<script lang="ts">
	import { CodeBlock, CodeBlockContent } from "$lib/components/ui/code-block";

	let { code }: { code: string } = $props();
${"</"}script>

<CodeBlock>
	<CodeBlockContent {code} lineNumbers />
</CodeBlock>
`;
</script>

<CodeBlock variant={p.variant} size={p.size} class="max-w-xl">
	<CodeBlockHeader>
		<CodeBlockTitle class="font-mono">components/snippet.svelte</CodeBlockTitle>
		<CodeBlockActions>
			<CodeBlockCopyButton value={CODE} />
		</CodeBlockActions>
	</CodeBlockHeader>
	<CodeBlockContent code={CODE} lineNumbers />
</CodeBlock>
