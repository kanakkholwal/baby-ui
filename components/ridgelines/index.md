---
title: Ridgelines
description: Stacked, rolling ridgelines where nearer ridges hide the ones behind, drawn on a canvas.
component: ridgelines
category: backgrounds
tags: [background, lines, waves, canvas, hero]
---

Each ridge is three summed sine waves, peaked towards the centre. It erases everything below it before stroking, so nearer ridges hide the ones behind without any depth sorting. Lines grow stronger down the stack, the field fades out at the sides, and centred `children` sit over a soft clearing in the surface colour.

The loop pauses off screen and in hidden tabs, reduced motion draws one still frame, and the colour resamples on theme change.
