---
title: Composer
description: "Chat input card: an attachment strip, a growing field with @ and # mentions, and a footer of actions, mode, model and a status-aware send."
component: composer
category: agents
tags: [composer, prompt, chat, input, mention, attachment]
---

Enter sends, Shift+Enter breaks the line, and a composing Enter never submits. `@` and `#`
open suggestions when you pass `people` and `channels`; a picked mention deletes as one token.

`status` drives the send button and is entirely yours: `sending` shows a spinner, `thinking`
and `streaming` turn it into stop (`onStop`), and `error` into retry (`onRetry`). The button
never moves, only its icon and label change.

## Parts

- `ComposerHeader` is the attachment strip. Pass `attachments` or render `ComposerAttachment` children; it eases open and shut.
- `ComposerAttachment` renders one data entry with the Attachment component (thumbnail or duotone badge per `kind`, ring from `progress`). Render `Attachment` parts yourself for anything custom.
- `ComposerContent` is the field, with `minRows`, `maxRows`, `people` and `channels`. `onMentionClick` and `renderMentionCard` (`mentionCard` snippet in Svelte) make tokens interactive.
- `onOpenAttachment` on the header, or `onOpen` per tile, makes tiles open your own preview or lightbox.
- `ComposerContent` children sit inside the field on the right; the `split` design puts `ComposerSubmit` there.
- `ComposerFooter` is one row that never wraps: `ComposerFooterStart` gives way first, `ComposerFooterEnd` keeps its width.
- `ComposerActions` is the plus menu: sections of `ComposerMenuLabel` and `ComposerMenuItem` rows built from `ComposerMenuIcon`, `ComposerMenuTitle` and `ComposerMenuHint`.
- `ComposerMenuText` stacks a title over its hint for two-line rows; `active` on `ComposerMenuItem` marks the current choice.
- `ComposerMode` is a chip to render as a `DropdownMenuTrigger`, such as permissions.
- `ComposerModelPicker` is optional and swappable: `ComposerModelTrigger`, then `ComposerModelContent` with models and a `ComposerEffort` slider.
- `ComposerFooterNote` is a short centred line, such as a disclaimer, hidden on narrow screens.
- `ComposerSubmit` is required and follows `status`.

## Keyboard and paste

Escape stops a reply in flight unless the mention list is open. Pasted files go to `onAttach`;
pasted rich text keeps its formatting as Markdown with `pasteFormat="markdown"`, and undo still works.
