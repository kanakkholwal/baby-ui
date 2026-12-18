---
title: Thermal Gradient
description: A heat map with a cold top, a hot base and plumes rising through drifting bands, drawn in WebGL.
component: thermal-gradient
category: backgrounds
tags: [background, thermal, heat map, gradient, webgl, shader]
---

Heat rises from the bottom edge: two octaves of noise carried upward become plumes, and faint
bands drift across them. Tones are heat maps rather than two-hue ramps, so each step is its own
temperature: `infrared` runs cold blue through violet and red to a hot yellow, `night` reads
like night vision. The pointer stirs the plumes while it moves.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and
renders `children` above. The loop pauses off screen, reduced motion draws one still frame, and
browsers without WebGL get a gradient of the tone's colours.

## Finishes

::example{name="finishes"}

## Tones

::example{name="tones"}

## Behind a hero

::example{name="hero"}
