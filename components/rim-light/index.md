---
title: Rim Light
description: "A light band orbiting the rim of a pill or card, with a soft bloom bleeding inward, for working and waiting states."
component: rim-light
category: animated
tags: [loader, glow, border, beam, composer]
---

Wrap anything: a composer, a search field, a card. The root paints the surface, so the wrapped
element should drop its own background (`bg-transparent shadow-none`). Stack two beams with
`offset` so a thin line leads a wider `bloom` wash.

## Sending

Flip `active` while the reply is pending; the light fades in and out over 450ms.

::example{name="send"}

## Tones

::example{name="tones"}

## Stacked beams

A `bloom` beam with a wide arc, led by a thin tapered line. `offset` is the arc difference as a
fraction of the lap, so the two tips meet.

::example{name="stacked"}

## Cards

Pass `radius` for anything that is not a pill.

::example{name="card"}
