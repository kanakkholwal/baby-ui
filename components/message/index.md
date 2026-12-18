---
title: Message
description: "Composable chat-turn parts: group, row, avatar, content, bubble, header and footer, with a spring entrance and its own colour variant."
component: message
category: agents
tags: [message, chat, ai]
---

Message is a set of parts, not one component with a dozen props. Compose the ones you need;
`Message` only owns alignment and the entrance, everything else (avatar, header, bubble colour,
footer) is a separate part that reads `Message`'s state off `data-*` attributes and group
selectors, the same way shadcn's own primitives compose.

## Parts

- `MessageGroup`: wraps several turns from one sender; clips sideways entrance travel.
- `Message`: the row. Owns `align` and the entrance; everything else is a child.
- `MessageAvatar`: a styled slot, not an image component; pass your own `<img>`/icon.
- `MessageContent`: the column of header/bubble/footer; self-aligns to `Message`'s `align`.
- `MessageBubble`: the coloured pill; `variant` is its own axis, independent of `align`.
- `MessageHeader` / `MessageFooter`: thin metadata rows (sender name, timestamp).
- `MessageTyping`: a three-dot "thinking" indicator, styled to sit inside a bubble.

```tsx
<Message align="end">
  <MessageContent>
    <MessageBubble variant="card">What does the registry emit?</MessageBubble>
  </MessageContent>
</Message>
```

## Colour and alignment are independent

`align` (`start`/`end`) only decides which side the row sits on and which way it enters from.
`MessageBubble`'s `variant` picks the pill's surface on its own: `default` (muted), `card` (the card
colour, for a muted transcript), `outline`, `destructive` for a failed send, and `ghost` (no pill, for
bare text like a streamed reply). Messages never use the brand colour. Nothing ties a surface to a
side, so a `start` turn can use `card` and an `end` one can use `ghost`.

## Motion

`motion="spring"` (the default) plays a CSS overshoot standing in for a real spring: slide in
from the side `align` points away from, with a scale settle, the same `--ease-spring` token
and 420ms duration TextTransition's spring preset uses. `fade` is opacity-only; `none` skips
the entrance. `animated={false}` skips it regardless of `motion`, for history already on
screen, so only a newly arriving message plays its entrance.

## Layout follows the parts you include

There's no `layout` prop. Drop `MessageAvatar` for a dense turn; drop `MessageHeader` and
`MessageFooter` for a bare bubble; nest a `MessageTyping` inside `MessageBubble` in place of
its text while a reply is pending. The row's own width already stays unconstrained, so a wide
turn is just a wide `MessageBubble`.

A centred `MessageMarker` notes a date or a resumed session between turns. For a long bubble,
wrap its text in ShowMore.
