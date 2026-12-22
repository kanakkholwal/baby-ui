---
title: Tool Chips
description: "An agent run as compact rows: each tool call shows its status, label and target, expands to what it did, and ends in file chips that preview their diff."
component: tool-chips
category: agents
tags: [tool, diff, agent, run]
---

Compose the run from parts: a `ToolChipsHeader`, then `ToolChipsBody` holding
`ToolChipsSteps` and `ToolChipsDiffs`. Each `ToolChipsStep` takes a `status`, so a live run
only updates its steps: a running step spins and shimmers, and its check draws when it lands.

- `framed` holds the steps in a card rim; `plain` sits straight in the thread.
- Expanded steps are controlled with `value` and `onValueChange`; the run with `open`.
- Give each step and diff chip an `index` and they fade up 30ms apart, including steps streamed in later.
- A `ToolChipsDiff` with `lines` previews its hunk in the shared hover card.

## Migrating

The data props became parts.

- `steps` → a `ToolChipsStep` per call, with `ToolChipsStepTrigger` (label and chip) and `ToolChipsStepDetail` of `ToolChipsStepLine`.
- `step.icon` → `icon` on `ToolChipsStepTrigger`; it shows once the step is done.
- `diffs` → `ToolChipsDiff` with `file`, `added`, `removed` and `lines` (was `add`, `del`).
- `hiddenDiffCount` → `ToolChipsMore` with your own text.
- `labels.header` → the `ToolChipsHeader` children.
- `onToggleRow` → `value` and `onValueChange`.
