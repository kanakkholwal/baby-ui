---
title: Trace
description: "The steps an agent takes, one line each: tool calls, searches, edits and sources, with a status and detail that opens in place."
component: trace
category: agents
tags: [agent, steps, tool call, timeline, reasoning]
---

A `Trace` is a list of lines. Each `TraceLine` has a `TraceIcon`, a `TraceTitle` and an optional
`TraceDescription`. Wrap a line in a link or button to make it act, or in a `TraceCollapsible` to
open its detail in place. Every step has the same shape, so tool calls, sources and plans built
from it look and behave alike.

## Failed tool call

`status="error"` turns the line red; a small destructive Code Block suits the output.

::example{name="failed-tool"}

## Sources

::example{name="sources"}

## Plan

`status="running"` shimmers the live step and `pending` dims the ones still queued.

::example{name="plan"}
