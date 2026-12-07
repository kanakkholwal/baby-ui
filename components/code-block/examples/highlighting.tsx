import {
	CodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@baby-ui/components/react/code-block";
import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

const CODE = `type User = { id: string; name: string };

export async function getUser(id: string): Promise<User> {
	const res = await fetch(\`/api/users/\${id}\`);
	if (!res.ok) throw new Error("Not found");
	return res.json();
}`;

/** Any highlighter works: pass its HTML. Shiki here, with both themes as CSS variables. */
export default function Highlighting() {
	const [html, setHtml] = useState<string>();
	useEffect(() => {
		let live = true;
		codeToHtml(CODE, {
			lang: "ts",
			themes: { light: "github-light", dark: "github-dark" },
			defaultColor: false,
		}).then((out) => live && setHtml(out));
		return () => {
			live = false;
		};
	}, []);
	return (
		<CodeBlock className="max-w-xl">
			<CodeBlockHeader>
				<CodeBlockTitle className="font-mono">lib/users.ts</CodeBlockTitle>
				<CodeBlockActions>
					<CodeBlockCopyButton value={CODE} />
				</CodeBlockActions>
			</CodeBlockHeader>
			{/* Plain text first, then the highlighted markup once it is ready. */}
			<CodeBlockContent lineNumbers html={html}>
				{CODE}
			</CodeBlockContent>
		</CodeBlock>
	);
}
