---
title: Wind Lines
description: Bending streamlines that brighten where gusts pass along them, drawn in WebGL.
component: wind-lines
category: backgrounds
tags: [background, wind, flow, lines, webgl, shader, hero]
---

The lines are iso-lines of a smooth lane field: horizontal bands bent by slowly warped noise. Each line's width is divided by the field's change per pixel, so lines stay about one pixel wide wherever they bunch or spread. Gusts of noise run along each lane at its own speed and brighten the line as they pass.

Output is premultiplied ink in the tone colour, so the page surface shows through in both themes, and centred `children` sit over a soft clearing. The loop runs at 30fps, pauses off screen and in hidden tabs, and reduced motion draws one still frame. Without WebGL nothing is drawn.
