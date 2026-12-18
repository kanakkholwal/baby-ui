---
title: Glass Ribbons
description: Liquid-glass ribbons with colour-split rims flowing over a dark glow, drawn in WebGL from theme tokens.
component: glass-ribbons
category: backgrounds
tags: [background, glass, ribbons, gradient, webgl, shader]
---

Bands of a never-repeating flow field become ribbons: each has a lit body, and where two meet
the rim splits into red, green and blue a hair apart. The pointer swirls them while it moves.
Light themes render inverted, so the glow reads as ink instead of washing out.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and
renders `children` above. The loop pauses off screen, reduced motion draws one still frame, and
browsers without WebGL get a gradient of the tone's colours.

## Finishes

::example{name="finishes"}

## Tones

::example{name="tones"}

## Behind a hero

::example{name="hero"}
