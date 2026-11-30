---
title: Aurora Flow
description: Light drifting through a WebGL field, as layered veils, folded silk or borealis curtains, coloured from theme tokens.
component: aurora-flow
category: backgrounds
tags: [background, aurora, borealis, silk, webgl, shader]
---

`veil` warps several octaves of value noise into three veils and a folded sheen, then adds a drifting light and a vignette. `silk` folds fabric diagonally: each fold has a lit lip and a shaded rise that blur and haze towards the right, and the folds bow towards the pointer. `borealis` hangs three curtains of rayed light over a twinkling star field, stirring where the pointer hovers. Every tone has a reading for all three, and colours come from theme tokens; light themes render in inverted space so glows read as ink instead of washing out.

The root fills its nearest positioned parent (or the viewport with `position="fixed"`) and renders `children` above the effect. The loop pauses off screen and in hidden tabs, reduced motion draws one still frame, and browsers without WebGL get a token gradient.
