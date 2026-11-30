---
title: Horizon Grid
description: A perspective grid rolling towards the viewer under a glowing horizon, drawn in WebGL.
component: horizon-grid
category: backgrounds
tags: [background, grid, perspective, webgl, shader, hero]
---

The floor is a perspective grid traced analytically in one fragment shader, with line widths fixed in screen pixels. Near the horizon, where lines crowd under a pixel, each one blends into its average coverage, so the distance reads as a soft haze instead of shimmering moiré. A thin glow marks the horizon, the field fades out at the sides, and `children` centre in the sky above it.

Output is premultiplied ink in the tone colour, so the page surface shows through in both themes. The loop runs at 30fps, pauses off screen and in hidden tabs, and reduced motion draws one still frame. Without WebGL nothing is drawn.
