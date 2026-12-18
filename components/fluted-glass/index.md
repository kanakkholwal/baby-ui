---
title: Fluted Glass
description: Soft colour pools seen through reeded glass, each flute bending the light behind it, drawn in WebGL.
component: fluted-glass
category: backgrounds
tags: [background, fluted glass, reeded glass, gradient, webgl, shader]
---

Colour pools drift behind a pane of vertical reeds. Each flute refracts what sits behind it
sideways, darkens toward its edges and carries a thin highlight down one side, so the pools
read as soft shapes broken into columns. The pointer swirls the pools while it moves.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and
renders `children` above. The loop pauses off screen, reduced motion draws one still frame, and
browsers without WebGL get a gradient of the tone's colours.

## Finishes

::example{name="finishes"}

## Tones

::example{name="tones"}

## Behind a hero

::example{name="hero"}
