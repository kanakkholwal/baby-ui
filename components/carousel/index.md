---
title: Carousel
description: "Slides browsed by drag, flick, trackpad swipe or keys. Compose content, arrows, dots and thumbnails; neighbours can peek in."
component: carousel
category: base
tags: [carousel, slider, gallery, swipe]
---

Compose `CarouselContent` with one `CarouselItem` per slide, then add the controls you want as
siblings: `CarouselPrevious`, `CarouselNext`, `CarouselDots` and
`CarouselThumbs` (one `CarouselThumb` per slide). Arrows float over the slide's edges.

`variant="peek"` shows scaled neighbours beside the slide; `flat` keeps them full size.
`variant="showcase"` is for large editorial media: put the controls in a `CarouselControls` row
and they become compact pill controls. Rotation has no button: set `interval` and drive
`autoplay` from your own state, and only when the viewer asked for it.

One `variant` picks the whole layout; every one keeps the same controlled index, gestures,
keyboard behaviour and controls.

- Rows: `default`, `peek`, `flat`, `inset` and `showcase`.
- Curves: `drum` puts the slides on the outside of a drum (the centre forward) and `panorama` on
  the inside of a curved wall (the centre recedes). `visibleItems`, `minScale` and `curve` tune them.
- `arc` turns the slides on a wheel: neighbours swing down, tilt, shrink and fade by distance.
- `frame` shows one photo at a time sliding inside a square; a `CarouselCaption` and a
  `CarouselControls` row of arrows and dots ride over the image.

The curves and `arc` wrap continuously. `visibleItems` is a ceiling: the curves show only
as many slides as fit without overlapping, down to one on a narrow container.

## Migrating

- `projection="convex"` → `variant="drum"`; `projection="concave"` → `variant="panorama"`.
  `projection` still works and wins when set.
- `arc={64}` → `curve={64}`; `arc` is still accepted.

## Captions that follow the slide

`CarouselCaption` holds copy for the active slide outside the track. Pass the current slide's
text; when the index changes it swaps with a short blur, entering from the side the track moved
toward (the shorter way round when `loop` is on), and announces the new copy politely.

```tsx
<Carousel label="Suites" index={index} onIndexChange={setIndex}>
  <CarouselContent>{/* CarouselItem slides */}</CarouselContent>
  <CarouselCaption>
    <h3 className="font-medium">{slides[index].title}</h3>
    <p className="text-muted-foreground text-sm">{slides[index].detail}</p>
  </CarouselCaption>
  <CarouselDots />
</Carousel>
```
