---
title: Contact Section
description: "A contact page section whose channel cards route the form: pick sales, support or press and the form re-addresses itself, then folds into a thank-you note."
component: contact-section
category: blocks
tags: [contact, form, marketing]
---

List each way to reach you as a `ContactSectionChannel` with an icon, title, detail and link.
Give each one a `value` and control the section's `value` to make the channels pick who the
form goes to: one card highlight glides to the choice and the form's title and description
swap to match.

- Put your fields and submit button in `ContactSectionFields` and the thank-you note in
  `ContactSectionSuccess`; set `status="success"` after your request resolves and the two fold
  past each other.
- `split` sets the form beside the copy; `stacked` centres the header over a row of channel cards.
- Compose the fields from Field, Input and Textarea; the channel pick replaces a topic select.
