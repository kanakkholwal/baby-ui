"use client";

import {
	type ComponentProps,
	type CSSProperties,
	createContext,
	type ReactNode,
	useContext,
} from "react";
import { CopyButton } from "../../copy-button/react/copy-button";
import { cn } from "../../lib/cn";
import { codeLines, type HighlightedLine, innerCode } from "../lines";
import {
	type CodeBlockLineVariant,
	type CodeBlockSize,
	type CodeBlockVariant,
	codeBlock,
	codeBlockLine,
} from "../variants";

export type { CodeBlockLineVariant, CodeBlockSize, CodeBlockVariant, HighlightedLine };

export interface CodeBlockProps extends ComponentProps<"div"> {
	variant?: CodeBlockVariant;
	size?: CodeBlockSize;
}

// Parts style themselves from the root's variant and size.
const CodeBlockContext = createContext(codeBlock());
const useStyles = () => useContext(CodeBlockContext);

/** Code, terminal output, logs and diffs: compose a header, the content and a footer. */
export function CodeBlock({
	className,
	variant = "default",
	size = "default",
	...props
}: CodeBlockProps) {
	const styles = codeBlock({ variant, size });
	return (
		<CodeBlockContext.Provider value={styles}>
			<div
				data-slot="code-block"
				data-variant={variant}
				data-size={size}
				className={cn(styles.root(), className)}
				{...props}
			/>
		</CodeBlockContext.Provider>
	);
}

export function CodeBlockHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="code-block-header"
			className={cn(useStyles().header(), className)}
			{...props}
		/>
	);
}

export function CodeBlockTitle({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="code-block-title"
			className={cn(useStyles().title(), className)}
			{...props}
		/>
	);
}

/** Buttons at the header's end, or floating over the code when placed directly in CodeBlock. */
export function CodeBlockActions({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="code-block-actions"
			className={cn(useStyles().actions(), className)}
			{...props}
		/>
	);
}

export interface CodeBlockCopyButtonProps
	extends Omit<ComponentProps<typeof CopyButton>, "text"> {
	/** What lands on the clipboard. */
	value: string;
}

export function CodeBlockCopyButton({
	value,
	iconOnly = true,
	...props
}: CodeBlockCopyButtonProps) {
	return (
		<CopyButton
			data-slot="code-block-copy-button"
			text={value}
			iconOnly={iconOnly}
			{...props}
		/>
	);
}

export interface CodeBlockContentProps extends ComponentProps<"pre"> {
	/** Wrap long lines instead of scrolling sideways. */
	wrap?: boolean;
	/** Number each line; a string child is split into lines for it. */
	lineNumbers?: boolean;
	/** The first line's number. */
	startLine?: number;
	/** Pre-highlighted markup from any highlighter (Shiki, highlight.js...); replaces children. */
	html?: string;
}

/** The code: a string, or CodeBlockLine rows for diffs, highlighted lines and tokens. */
export function CodeBlockContent({
	className,
	children,
	style,
	wrap = false,
	lineNumbers = false,
	startLine = 1,
	html,
	...props
}: CodeBlockContentProps) {
	const styles = useStyles();
	return (
		<pre
			data-slot="code-block-content"
			data-wrap={wrap || undefined}
			data-numbered={lineNumbers || undefined}
			dir="ltr"
			// biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must take focus to scroll by keyboard.
			tabIndex={0}
			style={{ counterReset: `line ${startLine - 1}`, ...style }}
			className={cn(styles.content(), className)}
			{...props}
		>
			{html ? (
				<code
					data-slot="code-block-code"
					className={styles.html()}
					// biome-ignore lint/security/noDangerouslySetInnerHtml: `html` is the caller's own highlighter output, by contract.
					dangerouslySetInnerHTML={{ __html: innerCode(html) }}
				/>
			) : (
				<code data-slot="code-block-code" className={styles.code()}>
					{lineNumbers && typeof children === "string"
						? codeLines(children).map((line, index) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: lines render in order and repeat, so position is the identity.
								<CodeBlockLine key={index}>{line}</CodeBlockLine>
							))
						: children}
				</code>
			)}
		</pre>
	);
}

export interface CodeBlockLineProps extends ComponentProps<"span"> {
	variant?: CodeBlockLineVariant;
}

export function CodeBlockLine({
	className,
	variant = "default",
	children,
	...props
}: CodeBlockLineProps) {
	// An empty line holds a newline so copying a selection keeps blank lines.
	const empty =
		children === undefined ||
		children === null ||
		children === "" ||
		(Array.isArray(children) && children.length === 0);
	return (
		<span
			data-slot="code-block-line"
			data-variant={variant}
			className={cn(codeBlockLine({ variant }), className)}
			{...props}
		>
			<span data-slot="code-block-line-content" className="min-w-0">
				{empty ? "\n" : children}
			</span>
		</span>
	);
}

export function CodeBlockFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="code-block-footer"
			className={cn(useStyles().footer(), className)}
			{...props}
		/>
	);
}

// "color:#24292e;--shiki-dark:#e1e4e8" to a React style object.
function parseStyle(style: string | undefined): CSSProperties | undefined {
	if (!style) return undefined;
	const out: Record<string, string> = {};
	for (const part of style.split(";")) {
		const at = part.indexOf(":");
		if (at < 1) continue;
		const key = part.slice(0, at).trim();
		const name = key.startsWith("--")
			? key
			: key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
		out[name] = part.slice(at + 1).trim();
	}
	return out;
}

/** A highlighted line's tokens as React nodes, for a CodeBlockLine child. */
export function renderHighlightedLine(line: HighlightedLine): ReactNode {
	if (typeof line === "string") return line;
	return line.map((token, index) => (
		// biome-ignore lint/suspicious/noArrayIndexKey: tokens render in order and repeat, so position is the identity.
		<span key={index} style={parseStyle(token.style)} className={token.class}>
			{token.content}
		</span>
	));
}
