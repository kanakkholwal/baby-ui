---
title: Expandable Card
description: "A card that opens in place: the header lifts like a lid, width and height grow together, and the details rise in once there is room."
component: expandable-card
category: advanced
tags: [card, disclosure, collapsible]
---

Built on Collapsible. Compose the header inside `ExpandableCardTrigger` (Media, Text with Title
and Description, Aside) and the details inside `ExpandableCardContent`. Escape closes the card and
returns focus to the header. To animate a changing description, wrap it in TextTransition.

## One surface

`variant="card"` drops the rim; the header and details share one surface.

::example{name="order"}

## Compact groups

`size="sm"` tightens the header for stacks of settings. `defaultOpen` starts one open.

::example{name="compact"}

## Growing sideways

Give `expandedWidth` a larger cap than `width` and the card widens as it opens, never past its
container. Control `open` to close it from an action inside.

::example{name="grow"}
