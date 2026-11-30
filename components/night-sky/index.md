---
title: Night Sky
description: A dark sky of twinkling stars and meteors, or a glowing eclipse rim, drawn in WebGL.
component: night-sky
category: backgrounds
tags: [background, stars, space, eclipse, webgl, shader, hero]
---

`stars` layers three parallax depths of hashed stars, each twinkling at its own rate, over a faint nebula and a horizon glow in the tone colour; a meteor crosses every six seconds. `eclipse` raises a dark disc from below the field with a hot rim whose brightest point slowly sweeps, and lifts `children` above it.

The scene is always night, whatever the page theme, so copy goes in white. The loop runs at 30fps, pauses off screen and in hidden tabs, and reduced motion draws one still frame. Without WebGL the root's dark sky colour shows on its own.
