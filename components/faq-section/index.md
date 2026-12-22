---
title: FAQ Section
description: "Frequently asked questions as one centred accordion, a topic rail beside its questions, or a list that filters and highlights as you type."
component: faq-section
category: blocks
tags: [faq, questions, help, support, accordion, search, section]
---

Composes `accordion`, `toggle-group`, `search-input` and `button`. Each item needs a
`question` and a plain-text `answer`; `category` groups it in the `columns` variant.

Arrange the parts: `FaqSectionHeader` with a title and description, `FaqSectionSearch` for
the `search` variant, `FaqSectionList`, `FaqSectionEmpty` and `FaqSectionContact`. The
`columns` variant puts the header, `FaqSectionTopics` and the contact in `FaqSectionRail`
beside the list.

`search` matches questions and answers while ignoring accents, marks every match, and shows
a short excerpt under a closed question that only matches in its answer.

Open answers, the topic and the query are all controllable: `value`, `category` and `query`
with their `on...Change` callbacks, or `bind:` in Svelte.

## Linking to an answer

Every question carries a fragment id built from its `id` (or question), such as
`#faq-how-do-refunds-work`. Opening the page at that fragment opens the answer, switches to its
topic and scrolls it into view. An open answer shows a Copy link button that copies the URL;
rename it with `copyLabel` and `copiedLabel` on `FaqSectionList`.
