---
title: Woven Gradient
description: A flowing gradient woven into twill cloth, its warp and weft catching the light out of step, drawn in WebGL.
component: woven-gradient
category: backgrounds
tags: [background, woven, fabric, twill, gradient, webgl, shader]
---

A slow gradient runs underneath a 2-over-2 twill at a fixed 6px thread pitch. Each thread is
shaded round, and warp and weft shimmer out of step, so the cloth reads as dyed fabric rather
than a pattern laid on top. The pointer swirls the dye while it moves.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and
renders `children` above. The loop pauses off screen, reduced motion draws one still frame, and
browsers without WebGL get a gradient of the tone's colours.

## Finishes

::example{name="finishes"}

## Tones

::example{name="tones"}

## Behind a hero

::example{name="hero"}
