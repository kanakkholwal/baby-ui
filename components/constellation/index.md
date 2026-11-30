---
title: Constellation
description: Drifting stars linked by hairlines that fade with distance, drawn on a canvas.
component: constellation
category: backgrounds
tags: [background, network, particles, canvas, hero]
---

Each star follows its own slow Lissajous orbit, and every pair closer than `reach` is joined by a line whose opacity falls off with distance. The field fades out towards the edges, and centred `children` sit over a soft clearing in the surface colour.

The loop pauses off screen and in hidden tabs, reduced motion draws one still frame, and the colour resamples on theme change.
