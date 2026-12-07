---
title: Model Selector
description: "Pick the model an agent runs on, by provider when there are several, with how hard it should think beside it."
component: model-selector
category: agents
tags: [model, provider, effort, picker, agent]
---

Model Selector is built from parts. With one provider, a list of models with a short line each,
an Effort row and More models for older ones. Add `ModelSelectorProviders` and the panel splits:
a rail of provider tabs on the left, as tall as the list, and the models on the right. The chosen
model carries its effort as a pill.

Ids stay typed: pass your own `as const` list and `value`, `onValueChange` and effort levels
narrow to its ids.

## Single provider

::example{name="single"}

## By provider

Framed, with quick search across providers and effort as a slider on the chosen model.

::example{name="providers"}

## Effort on the chosen model

`closeOnSelect={false}` keeps the panel open, so effort can be set right after picking.

::example{name="effort-slider"}

## Keyboard

Arrows move through the list and letters jump to a name. ArrowRight opens Effort or More models,
or crosses from the provider rail into the list; ArrowLeft goes back.
