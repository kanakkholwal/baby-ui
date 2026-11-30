---
title: Halftone Field
description: A grid of ink dots or cells whose size follows a moving field, drawn in WebGL.
component: halftone-field
category: backgrounds
tags: [background, halftone, dither, dots, webgl, shader, hero]
---

Every cell samples one value at its centre and draws a single mark from it. `ripple` sizes round dots by two interfering waves, `drift` turns the screen 30 degrees and sizes dots by drifting noise like printed halftone, and `dither` switches square cells on against a 4x4 Bayer threshold. `cells` sets how many fit across the height.

Output is premultiplied ink in the tone colour, so the page surface shows through in both themes, and centred `children` sit over a soft clearing. The loop runs at 30fps, pauses off screen and in hidden tabs, and reduced motion draws one still frame. Without WebGL nothing is drawn.
