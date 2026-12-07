---
title: Audio Composer
description: "The prompt box of a voice agent: a script of lines, each read by a chosen voice with delivery cues, previews, speed and an estimated length."
component: audio-composer
category: agents
tags: [audio, speech, tts, voice, script, agent]
---

Built on Composer, so the frame, model picker and generate button are Composer's own parts. Each
line has a speaker and its words; type `[` for a delivery cue such as `[laughs]` or a pause.
Enter starts the next line, Backspace on an empty line removes it, and Ctrl or Cmd+Enter
generates. `onGenerate` receives every line with words, in order, with the speed.

## One narrator

A single voice reads an ad. `variant="plain"` sits inside a chat turn, and a slower speed
stretches the length estimate.

::example{name="narration"}

## Your own cues

Cues are data. A game scene might use growls and a two-second beat; `seconds` counts toward the
length estimate. New lines alternate between the voices.

::example{name="game-dialogue"}
