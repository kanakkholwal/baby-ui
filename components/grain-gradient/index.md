---
title: Grain Gradient
description: A full-bleed glow that breathes, or a drifting domain-warped cloud, under a static film grain.
component: grain-gradient
category: backgrounds
tags: [background, gradient, grain, noise, cloud]
---

`breathe` is a token-coloured glow and a curved shadow edge that breathe out of phase on CSS keyframes inside a scene you can rotate with `angle`; it ships no script. `cloud` warps value noise into a drifting cloud that lights to a pale core, drawn in WebGL only when picked; light themes render it as ink. The grain is one seamless `feTurbulence` tile over both, rendered once and repeated, never animated.

The root fills its nearest positioned parent and renders `children` above the effect. Reduced motion holds the composition still.
