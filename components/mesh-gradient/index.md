---
title: Mesh Gradient
description: Five colour pools drifting on their own slow loops and blending into each other, drawn in WebGL.
component: mesh-gradient
category: backgrounds
tags: [background, mesh gradient, gradient, blobs, webgl, shader]
---

Five pools of colour each follow their own slow loop across a gently warped plane and blend by
distance, so the mix never settles into one arrangement. Tones are pool sets rather than ramps:
`chart` takes four chart colours, `accent` the primary family, `sunset` warm hues into violet.
The pointer swirls the pools while it moves.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and
renders `children` above. The loop pauses off screen, reduced motion draws one still frame, and
browsers without WebGL get a gradient of the tone's colours.

## Finishes

::example{name="finishes"}

## Tones

::example{name="tones"}

## Behind a hero

::example{name="hero"}
