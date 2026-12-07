---
title: Image Composer
description: "The prompt box of an image agent: role-tagged reference pictures, the prompt, shape, image count, model and generate."
component: image-composer
category: agents
tags: [image, prompt, agent, generate, reference]
---

Built on Composer, so the field, model picker and generate button are Composer's own parts.
Each reference carries a role that tells the agent what to take from it, and `onGenerate`
receives the prompt with the whole request: references, shape and count. Pasting an image into
the prompt or dropping one on Add calls `onAddReferences`. Pass
`imageReferenceTrigger(references)` to ComposerContent's `triggers` and `@` offers the references
by role, with their thumbnails; the named ones arrive in the request's `mentions`.

## In a chat turn

`variant="plain"` sits inside a conversation. Until the first reference lands, Add is a wide hint.

::example{name="chat-turn"}

## Your own roles and shapes

Roles, shapes and counts are data. A brand kit might steer with product, brand and mood, and
render print and social sizes.

::example{name="brand-kit"}

## While it generates

A busy `status` locks the references, shape and count, and generate becomes stop.

::example{name="generating"}
