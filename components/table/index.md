---
title: Table
description: Semantic table parts (header, body, footer, row, head, cell, caption) with hairline row dividers and an optional bordered edge.
component: table
category: base
tags: [table, data, grid, rows, columns]
---

A real `<table>`/`<thead>`/`<tbody>`/`<tr>`/`<th>`/`<td>` tree. No anchoring, no portal,
no ARIA role overrides: the semantic elements already are the accessible primitive.

## Density is set once

`density` lives on `<Table>` and every `TableHead`/`TableCell` beneath it reads it back
through context, so nested cells never repeat the prop.

## Selected rows

Give a row `data-state="selected"` (or `aria-selected="true"`) to pick up the built-in
selected-row background; there's no separate `selected` prop to keep in sync.

## Borderless by default, bordered on request

The header is a surface step and rows keep a soft divider, so a table needs no frame. Pass
`bordered` on `<Table>` for the classic edge: a hairline around the default variant, under its
header and above its footer. `bordered` combines with `density` and is read by every part through
context.
