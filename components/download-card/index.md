---
title: Download Card
description: "Any long job as a card: downloads, uploads, model pulls, updates, exports and syncs, as a step pipeline over a live bar."
component: download-card
category: advanced
tags: [download, upload, progress, update, export, sync]
---

Every value is a prop: drive `step`, `status`, `value` and `rate` from the real job, and the
card renders it. Each step counts in its own `unit`, so one job can count bytes, then pages, then
a share. Actions render only in states where they apply and only when you pass a handler; the
finishing action (Open, Load, Restart) is yours to render from `status`.

## A file

One bytes step is the default, so the track hides. The media ring and the bar follow the same
share; the footer sits on the rim.

::example{name="file"}

## A model

Pass `steps` for a pipeline. A step with no `unit` counts a share; leave `value` out for one with
no measurable progress, like loading into memory.

::example{name="model"}

## An export

A `count` step reads in its `noun`: 12 of 40 pages, 3 pages a second. Media takes any glyph.
`variant="card"` keeps everything on one surface.

::example{name="export"}

## An app update

`status="done"` ticks every step and fills the bar. Put the restart button beside the stats.

::example{name="update"}

## A list of jobs

`queued`, `paused` and `failed` each change the ring, the bar and the stats. `variant="plain"`
stacks several jobs inside one card.

::example{name="jobs"}
