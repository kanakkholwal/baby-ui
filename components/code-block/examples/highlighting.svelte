<script lang="ts">
import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@baby-ui/components/svelte/code-block";
import { codeToHtml } from "shiki";

// Any highlighter works: pass its HTML. Shiki here, with both themes as CSS variables.
const CODE = `type User = { id: string; name: string };

export async function getUser(id: string): Promise<User> {
	const res = await fetch(\`/api/users/\${id}\`);
	if (!res.ok) throw new Error("Not found");
	return res.json();
}`;

let html = $state<string>();
$effect(() => {
	let live = true;
	codeToHtml(CODE, {
		lang: "ts",
		themes: { light: "github-light", dark: "github-dark" },
		defaultColor: false,
	}).then((out) => {
		if (live) html = out;
	});
	return () => {
		live = false;
	};
});
</script>

<CodeBlock class="max-w-xl">
	<CodeBlockHeader>
		<CodeBlockTitle class="font-mono">lib/users.ts</CodeBlockTitle>
		<CodeBlockActions>
			<CodeBlockCopyButton value={CODE} />
		</CodeBlockActions>
	</CodeBlockHeader>
	<!-- Plain text first, then the highlighted markup once it is ready. -->
	<CodeBlockContent code={CODE} {html} lineNumbers />
</CodeBlock>
