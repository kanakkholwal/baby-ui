---
title: Email Kit
description: Shell, header, heading, text, button, callout, divider, footer, code and key-value parts for transactional email, themed from your tokens.
component: email-kit
category: emails
tags: [email, react email, better svelte email, transactional]
---

Built on [React Email](https://react.email) and
[Better Svelte Email](https://better-svelte-email.konixy.dev/docs), with the same part names in both.
Every template on this site is built from these parts. The preview shows the
[Welcome Email](/emails/email-welcome).

Inboxes can't read CSS variables or oklch, so `lib/email-theme.ts` holds your tokens as hex, with
a `-dark` twin for each. Each part pairs a class with its dark twin (`bg-card dark:bg-card-dark`),
and inboxes that support `prefers-color-scheme` switch to the dark palette.

```svelte
<EmailShell preview="Your receipt from Acme">
	<EmailHeader brand="Acme" />
	<EmailHeading>Payment received</EmailHeading>
	<EmailText tone="muted">Thanks for your order.</EmailText>
	<EmailKeyValue rows={[{ label: "Plan", value: "Pro, monthly" }]} total={{ label: "Total", value: "$24.00" }} />
	<EmailButton href="https://acme.com/billing">View invoice</EmailButton>
	{#snippet footer()}
		<EmailFooter lines={["Acme, Inc.", "1 Main St, Springfield"]} />
	{/snippet}
</EmailShell>
```

## Fit it to your brand

`createEmailTheme` (in `lib/email-brand.ts`) returns the Tailwind theme with your brand applied.
Parts use semantic classes (`px-gutter`, `py-stack`, `rounded-card`, `rounded-control`), so one call
re-fits every template.

| Option | Effect |
| --- | --- |
| `primary` | Brand colour. The soft fill, the dark-mode twin and a 4.5:1 button label derive from it. |
| `radius` | `none`, `sm`, `md`, `lg` or `full`: card, panel, button and badge corners together. |
| `density` | `compact`, `default` or `relaxed`: gutters, padding and gaps scale as one. |
| `fontSans`, `fontMono` | Font stacks. |
| `fonts` | Web font files for those stacks, linked in the head. Defaults to Inter and JetBrains Mono from a public CDN; `[]` sends system fonts only. |
| `colors` | Any other token, in hex. |

React takes it per send; Better Svelte Email takes it on the renderer.

## Fonts

Inboxes cannot read fonts bundled with your app, so `EmailShell` links each face by URL in a
`<style>` block: Apple Mail, iOS Mail, Outlook for Mac, Thunderbird and Samsung Mail load it, and
the preview here does too. Gmail and Outlook on Windows ignore web fonts and fall back to the
system faces in the stack, which is why the stacks end in `-apple-system`, `Segoe UI` and `Arial`.

To self-host, upload the woff2 files somewhere public and pass them (in Svelte, as the shell's
`fonts` prop, since the brand goes to the renderer):

```tsx
<EmailShell
  preview="Your receipt"
  brand={{
    fontSans: ["Geist", "Arial", "sans-serif"],
    fonts: [{ family: "Geist", weight: 400, url: "https://cdn.example.com/geist-400.woff2" }],
  }}
>
```

```tsx
<EmailShell preview="Your receipt" brand={{ primary: "#e11d48", radius: "lg", density: "compact" }}>
```

```ts
const renderer = new Renderer({
	tailwindConfig: { ...createEmailTheme({ primary: "#e11d48" }), presets: [pixelBasedPreset] },
});
```

- `EmailShell` sets a 600px column, the widest any inbox reliably shows, with a 12px gutter so
  phones keep the card near the edge.
- `EmailHeader` sets a square mark beside the product name (`variant="lockup"`), or a wordmark
  image alone (`"logo"`). Use PNG: Gmail and Outlook drop SVG.
- `EmailCallout` tones are soft fills. The text still has to say what happened, because colour
  alone carries no meaning for screen readers or high-contrast modes.
- `EmailFooter` takes the sender name and postal address. Anti-spam law in many regions requires
  them in commercial email.
- Render with Tailwind applied: React Email's `<Tailwind>` is inside `EmailShell`. In Svelte, pass
  `emailTailwindConfig` to `new Renderer({ tailwindConfig })`, as shown on each template page.
