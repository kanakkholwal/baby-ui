---
title: Light Beam
description: Light pouring between two swaying curves, pinched to a point and leaving as a thin line, drawn in WebGL.
component: light-beam
category: backgrounds
tags: [background, light beam, prism, gradient, webgl, shader]
---

Light enters from the left between two dark curves that sway, narrows to a point about
two-thirds across and runs on as a hairline, with bands streaming through it and a pulse that
travels its length. `prism` splits the light into a spectrum across the beam's width. The
pointer bends the beam while it moves.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and
renders `children` above. The loop pauses off screen, reduced motion draws one still frame, and
browsers without WebGL get a gradient of the tone's colours.

## Finishes

::example{name="finishes"}

## Tones

::example{name="tones"}

## Behind a hero

::example{name="hero"}
