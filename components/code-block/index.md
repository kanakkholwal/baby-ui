---
title: Code Block
description: Code, terminal output, logs and diffs, with a header, line numbers, wrapping and any highlighter's output.
component: code-block
category: base
tags: [code, block, terminal, diff, log, syntax]
---

Code Block is built from parts: `CodeBlockHeader` with a `CodeBlockTitle` and `CodeBlockActions`,
`CodeBlockContent` for the code, and an optional `CodeBlockFooter`. Put `CodeBlockActions`
directly in the block and they float over the code instead.

`CodeBlockContent` takes a string (`code` in Svelte), `CodeBlockLine` rows for diffs and called-out
lines, or `html`. With `lineNumbers` a string is split into numbered lines for you; numbers are CSS
counters, so copying a selection gives code only.

## Diff

::example{name="diff"}

## Bring your own highlighter

Nothing is bundled. Pass `html` from Shiki, highlight.js or Prism and its `.line` spans get the
same gutter; Shiki's dual themes (`defaultColor: false`) follow light and dark. Plain text shows
until the markup is ready.

::example{name="highlighting"}

## Terminal output

`variant="destructive"` and `size="sm"` suit a failed command or tool result.

::example{name="terminal-error"}
