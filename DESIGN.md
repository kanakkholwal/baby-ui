# Baby UI design contract

The single reference for how every base component looks and moves. Tokens live in
`packages/tokens/src` (`tokens.css`, `theme.css`, `motion.css`); class contracts live in each
component's `variants.ts`.

## API

- shadcn shape only: `variant` and `size` props, plus a component-specific axis where needed
  (`side`, `density`). No new API ideology.
- Every class contract is a `tv()` object in `variants.ts`, with one slot per part
  (`backdrop`, `popup`, `panel`, `handle`...). No UPPER_CASE class-string constants.
- Prop types derive from the tv: `NonNullable<VariantProps<typeof x>["variant"]>`.
- Shared contracts are written for both primitives at once: Base UI emits
  `data-open`/`data-closed`/`data-starting-style`, bits-ui emits `data-state=open|closed`.
- The site package and generated registry read these same component contracts and token files;
  no registry-only copy of classes or CSS is maintained.

## Colour

- Neutrals: `background`, `card`, `popover`, `muted`, `border`, `border-strong`, `input`.
  Each surface is its own step: light is a white page, grey `card`, `popover` `lab(96.52% 0 0)`
  (#f5f5f5, lifted by shadow) and a darker `muted`; dark is page 17%, card 21%, popover #1c1c1c,
  muted 27%. The popover values are the user's pick (2026-10-03), matching their reference palette.
- Field and divider edges stay hairlines (`border` about 1.16:1; light `input` 1.24:1 on a white field, raised 2026-11-17 after an OTP-on-card contrast report; 3:1 is unreachable without a heavy edge). Off tracks of switches,
  sliders and progress use `track` (1.39 light, 1.49 dark) so the off state reads. Dark hover is 4.5%.
  A field's edge is a 0.5px shadow hairline, `--field-edge` (ink 6%, white 10% dark) inside `--field-shadow` with a lift; a border cannot go under 1px (affectUI measurements, user 2026-12-07).
  Field states: rest `--field-shadow`, hover `--field-shadow-hover` (12%), focus `--field-focus` (a 0.5px accent edge at 76% with a 2px glow at 35%, 50% dark; Input and Textarea `ring`, the default) or `--field-focus-edge` (a crisp 1px edge, `outline`), invalid `--field-invalid` and `--field-invalid-focus`, disabled a 4% fill at 50% opacity.
- Fields fill with `--field`: the page colour in light, the card step in dark, so a field reads as
  an object rather than a hole.
- Tooltips follow the mode (`bg-popover text-popover-foreground` with the overlay shadow), like every other floating surface; they never invert.
- Nest by surface step, not border; a framed body adds a hairline `border-border` where the steps
  sit close. Regions inside an overlay (search, filters, list) recess into `bg-background` with a
  hairline, never a third, lighter fill.
- Separation order (owner direction, 2026-11-17): spacing first, then a surface step, then a soft
  shadow (floating layers only), then a hairline as last resort. Borders stay only where they carry
  function: fields and outline variants (3:1 boundary), table row dividers, framed rims.
  - Cards, sections and sidebars separate by surface step and gap, no border.
  - Never nest the same surface step twice; card in card goes one step up or down.
  - Tables: no vertical or outer borders; row dividers at hairline alpha, header as a surface step.
  - Every adjacent surface pair keeps 1.15:1 lightness separation in both modes (measured).
  - Inner bodies of framed surfaces carry no shadow; the step between rim and body is the depth.
  - Tables and Cards take a `bordered` prop (compound variant) for the classic edge.
  - No forced 1px ring or border for depth, on any surface: popovers, menus, dropdowns, tab
    triggers, cards, code frames. Depth is a surface step plus a soft shadow (no `0 0 0 1px` or
    `inset 0 0 0 1px` layer in a shadow token). Only fields, outline variants and table rows keep a hairline.
  - Focus rings are never removed.
- Neutral chroma stays at or under 0.004 (hue 265) so every accent theme reads true.
- Accent: Blue. `primary` is `var(--accent)`; `ring` and `accent-ink` follow the theme ink.
- Status: `success`, `warning`, `destructive`, `info`. Info is sky (`oklch(54% 0.12 240)`, both modes),
  never a second primary blue; destructive and info keep a white label at 4.5:1 or more.
- Theme presets swap the accent only; neutrals never change per theme.

## Emails

- Email parts take spacing and corners from tokens (`gutter` 24, `pad` 16, `stack` and `section` 24, `block` 20, `gap` 12; `card`, `inner`, `control`, `chip`), never raw `px-6` or `rounded-lg`.
- `createEmailTheme({ primary, radius, density })` fits a brand: soft fills and the dark twin derive from `primary`, labels hold 4.5:1, density scales spacing together.

## Type

- Satoshi remains the heading face. Product headings prefer medium weight; the Baby UI brand
  mark keeps its established semibold treatment.
- UI text uses six sizes: `text-2xs` 11/16 (counts, tiny badges), `text-xs` 12/16 (meta,
  badges, kbd), `text-md` 13/20 (dense rows: `sm` sidebars and menus), `text-sm` 14/20
  (controls, rows, body in components), `text-base` 16/24 (reading text), `text-lg` 18/28
  (panel titles). `md` sits below `sm` because tailwind-merge only knows those names as sizes.
- Display uses three: `text-2xl`, `text-4xl`, `text-6xl`, tracking baked into each size.
- No `text-[Npx]` and no arbitrary `tracking-[...]` in components. Uppercase eyebrows take a
  native step (`tracking-wide` to `tracking-widest`); display headlines may take `tracking-tight`.
- Emails and OG images are exempt: their renderers need pixel values.

## Class rule

- Base components are shadcn drop-ins: native Tailwind utilities or CSS-variable utilities
  (`shadow-(--overlay-shadow)`, `duration-(--duration-fast)`), never custom named utilities.
  tailwind-merge does not know custom names, so a consumer's `p-0` could not replace them.
- Tailwind first: no custom CSS unless Tailwind cannot express it. `motion.css` holds `@keyframes`
  plus the few rules that need real CSS (`::backdrop`, thumbs, scrollbars); animations attach
  through `animate-[name_duration_ease]` classes, so they stay in the cascade layer utilities use.

## Spacing

- Container padding: menus `p-1`, popovers `p-3`, framed bodies `p-5`, dialogs and sheets `p-6`.
- Rows and controls keep their own size-based padding inside those containers.

## Compact panels

Settings sheets, inspectors and property panels read as one dense grid, not stacked forms.

- Panel header `h-9`: title (`text-sm font-semibold`) left, muted meta right, hairline below.
- Sections: an uppercase eyebrow header (`min-h-5`, `text-xs`, muted, native tracking) with a
  right-aligned action slot; optional collapse with a rotating chevron. Body rows `gap-2.5`.
- Rows: a fixed label column (`w-20`, muted `text-xs`, truncates) beside a `flex-1` control
  cell (`gap-1.5`). Multi-line controls top-align the label.
- Controls inside rows are the `sm` size; dividers are `border-border/60`, used between
  sections only.

## Control scale

Every control (buttons, fields, triggers, toggles, tabs, pagination) sits on one height ladder,
so any two controls of the same `size` line up in a row. Size names are shadcn's: the middle
step is `default`, never `md`.

| `size` | Height | Radius | Text | Icon | Field `px` | Button `px` | Gap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `xs` | `h-6` 24 | `rounded-sm` 4 | `text-xs` | `size-3` | `px-2` | `px-2` | `gap-1` |
| `sm` | `h-8` 32 | `rounded-md` 6 | `text-md` 13 | `size-3.5` | `px-2.5` | `px-3` | `gap-1.5` |
| `default` | `h-9` 36 | `rounded-lg` 8 | `text-sm` | `size-4` | `px-3` | `px-4` | `gap-2` |
| `lg` | `h-10` 40 | `rounded-lg` 8 | `text-sm` | `size-4.5` | `px-3.5` | `px-5` | `gap-2` |
| `xl` | `h-12` 48 | `rounded-xl` 12 | `text-base` | `size-5` | `px-4` | `px-6` | `gap-2.5` |

One ladder, no per-recipe overrides (2026-11-17): a compact height preview in `controlSize` once
made Input and Select 32px beside 36px Buttons in the same form. Heights come only from the `h-*`
in this table; never add `[height:var(...)]!` or a second scale.

- Radius rides the size variant, never the base: the ladder holds radius at 17 to 25% of height,
  rounded but tight, the site's own scale (user, 2026-12-07). Button adds `roundness`:
  `default` (the ladder), `soft` (about 35 to 40% of the height: `lg`, `xl`, `xl`, `2xl`, `3xl` by step, icon
  squares included) and `full` (pill or circle); the default stays on the ladder (user, 2026-11-26).
- Only Button, Badge and Select have the `xs` step; every other control's smallest size is `sm`.
- A group (ToggleGroup, segmented Tabs) is the control height in total: rim plus items.
  `segmented` ToggleGroup and `segment` Tabs share one look: capsule track, raised pill, no border.
- Text entry is `text-base` below `md` and the table's size from `md` up; iOS zooms under 16px.
- Popup rows pair with their trigger's size: `xs` 24, `sm` 28, `default` 32, `lg` 36, `xl` 40.
- Every axis that scales a component's footprint is `size`, and its middle step is `default`
  everywhere in the library, not only on controls. Other axes (`gap`, `spacing`, `radius`) keep
  their own names.
- Chip fields (MultiSelect, TagInput) use `min-h` on the ladder; inner rows are the height minus
  border and padding, and chips step with the field (`sm` Badge `sm`, `default`/`lg`
  Badge `default`, `xl` Badge `lg`).
- Tabs: the list is the ladder height in every variant; segment triggers and marker sit
  `calc(radius - 2px)` inside the list. InputOTP slots and Pagination links are ladder squares
  (`min-w`, so long numbers widen).
- Hit areas: a control drawn under 24px (chip remove) gets an invisible `after:-inset-1` target.
- Non-control boxes keep their own scales but the same radius ratio: Badge `sm` `rounded-sm`,
  then `rounded-md`; Avatar 24 / 32 / 40 / 56 (square `md`, `lg`, `xl`, `2xl`), initials
  `text-2xs` to `text-base`; key caps 3px to `rounded-md`.

## Taste

Decision (product): outside form elements we follow a soft, consistent, Figma-drawn look: pills,
neutral fills, short dividers (user, 2026-11-26). Form fields follow the field rules above.

- Buttons keep the ladder radius by default; `roundness="soft"` rounds more in proportion and
  `roundness="full"` makes the pill, for hero, toolbar and grouped actions. Every variant keeps the
  base 1px transparent border (fills paint under it), so switching variants never shifts layout;
  `outline` is the only one with a visible edge.
- Families stay apart (measured, 2026-12-08): solids are a soft top-lit gradient (`--button-*`) with
  `--button-shadow`; `_surface` is the raised key (dark ring, lit top line, bottom bevel, two-step
  drop); soft is a borderless tint; `light` is always white, `dark` inverts with the theme.
- Hover and press only raise label contrast: white-label fills darken, secondary steps toward
  `--foreground` (`--secondary-hover`/`-active`).
  A fill changes by one step on hover (100ms) and the press squish settles slower (250ms) at 0.97
  scale. Never give a button icon a negative margin: the loading faces clip overflow and cut the icon's edge.
- Grouped buttons share one fill: the outer ends are pills, inner corners are square, and a short
  divider (half the height, 15% of the text colour) separates segments instead of a border.
- Soft neutral fills (`foreground` at 5 to 10%) are the default for secondary actions and chips;
  saturated fills are for the one primary action per view.
- Headings and body are Inter (Geist Mono for code). Prose is 16px on phones and 14px from 48rem
  at 24px leading; `h2` is 1.25em semibold, `h3` 1.125em.
- Site chrome text is 12 (meta, counts, descriptions), 13 (nav, tabs) and 14 (body, card titles),
  one leading each (16, 20, 20); 11px is for key caps only (user, 2026-12-07).
- Section rhythm on docs pages: 2.5rem above a heading, 1rem below, full-width content.
- Surfaces nest by step with concentric radii (outer minus inset); depth is a surface step plus
  the soft overlay shadow, never a ring.

## Shape

- `--radius` is 8px and scales `sm` to `3xl` (`-4px` to `+12px`): 4, 6, 8, 12, 16, 20. The site
  and the library share it; installs keep the host's scale until the `theme` item is added.
- Controls: the ladder above. Cards: `rounded-xl`, 16px card spacing. Menus, selects and popovers: `rounded-(--menu-radius)` (10px); menus `p-1` with 32px rows (`px-2`, 13px, `rounded-md` 6px corners, a 10px icon gap), hover 6% (8% dark), press 8%, separators a 0.5px line at 6% (affectUI measurements, user 2026-12-07). Dialogs and sheets: `rounded-2xl`.
  Drawers: `rounded-3xl` on the free edge. Calendar days and range cells: `rounded-full`.
- Concentric: a nested corner is the outer radius minus the inset. Menus are `rounded-(--menu-radius) p-1`, so
  rows are `rounded-md` (10px minus 4px); an `xs` menu is `rounded-lg p-1` with `rounded-sm` rows; framed bodies in
  a `rounded-2xl p-1` rim are `rounded-[calc(var(--radius-2xl)-0.25rem)]`.
- Checkbox and radio boxes: 14 `rounded-[4px]`, 16 `rounded-[5px]`, 20 `rounded-md`, 24 `rounded-md`.
- Shadows: `--surface-shadow`, `--overlay-shadow`, `--button-shadow`, the field set (`--field-shadow`, `-hover`, `--field-focus`, `--field-focus-edge`, `--field-invalid`, `--field-invalid-focus`), `--thumb-shadow`, used
  as `shadow-(--overlay-shadow)`.

## Motion

Motion is CSS-only. Exits undercut entrances; reduced motion keeps opacity and drops travel.

| Contract | Used by | In | Out | Easing |
| --- | --- | --- | --- | --- |
| `ANCHORED` (`lib/anchor.ts`) | Popover, Tooltip, HoverCard, DropdownMenu, ContextMenu, Select, Combobox, MultiSelect, NavigationMenu, DatePicker, ColorPicker field | opacity + scale 0.97 to 1, 4px lean from the trigger, 150ms | to scale 0.98, 100ms | `ease` |
| `dialogFrame` popup | Dialog, AlertDialog | `zoom` default; optional fade, directional slide or centre morph, 250ms | reverse the selected path, 100ms; morph stays opaque and folds for 250ms | `--ease-out-quad` |
| `dialogFrame` backdrop | Dialog, AlertDialog, Command | opacity, 150ms | 100ms | `--ease-out` |
| `sheet` panel and backdrop | Sheet | translate from the edge, 250ms | 200ms | `--ease-drawer` |
| vaul | Drawer | vaul's drag physics, 500ms | gesture-driven | `--ease-drawer` |
| Command popup | Command | instant (opened from the keyboard) | fade, 100ms | `--ease-out` |
| Collapse | Accordion, Collapsible, FileTree | grid-template-rows, 200ms; Accordion optionally expands on the 600ms bouncy spring or a 150ms fade | reverse geometry; bouncy closes on the 400ms snappy spring | `--ease-out-quad` / sampled springs |
| Press | Button, menu rows, calendar days, pagination, breadcrumb ellipsis | `--press-scale*` per size | eases back over 250ms | `--ease-out-quart` |
| Check and dot | Menu checkbox/radio rows, Select, MultiSelect, RadioGroup | tick draws (stroke-dashoffset), dot pops 0.7 to 1, 250ms | reverse | linear / `--ease-out-quart` |
| Chip | MultiSelect, TagInput | pops in from 0.95, 200ms | removed at once | `--ease-out` |
| Indicator | Tabs, ToggleGroup | 250ms slide | 250ms | `--ease-drawer` |
| Filter pill (`lib/pill.ts`) | Command filters and scopes, DateRangePicker presets | 250ms slide between options | 250ms | `--ease-out` |
| Row marker | Command | snaps on keys; glides 150ms when the pointer moves it | snaps | `--ease-out` |
| Key cap | Command hints | 1px press while its key is held | 100ms | `--ease-out` |
| Carousel projection | Carousel | linear, concave or convex x/y/scale derived from the same drag position | retraces the same projected path | track spring (300 / 34) |
| Aspect ratio morph | AspectRatio | native `aspect-ratio`, 250ms smooth or 600ms sampled spring | follows the next controlled ratio | `--ease-drawer` / `--ease-spring-bouncy` |

Micro-interactions everywhere: every interactive part answers. Presses scale, the active
option's indicator slides instead of repainting, paging views slide the way they travel, chevrons
rotate with their disclosure, changing values roll or tick. Keyboard-repeated motion snaps;
pointer-driven motion may glide.

Tokens:

- Four speeds only, as `duration-(--duration-instant)` 100, `-fast` 150, `-base` 200 and
  `-slow` 250. Raw `duration-300` or `duration-[420ms]` is a bug.
- Roles map onto them: press, tooltip, dropdown and backdrop are fast; collapse and panel exit
  are base; overlay entrances are slow; every exit is instant. `--duration-drawer` 500 is vaul only.
- Scrims fade in on `--duration-backdrop`, landing before their panel, and leave with it.
  Drawer's scrim is vaul's.
- Overlays (popover, menus, dialog, sheet, drawer, command) sit on `bg-popover` with
  `shadow-(--overlay-shadow)` (soft shadows, no 1px ring) and no CSS border; framed variants put a
  `bg-card` rim around a `bg-popover` body, so the step between them is the edge.
- Springs are CSS `linear()` curves: `ease-(--ease-spring-snappy)` over 400ms (no overshoot) and
  `ease-(--ease-spring-bouncy)` over 600ms (3% overshoot). No JS animation library.
- Scales: `--popover-enter-scale` 0.97, `--popover-exit-scale` 0.98, `--modal-enter-scale` 1.02,
  `--press-scale` 0.98 (`-sm` 0.97, `-lg` 0.985, `-icon` 0.96, `-row` 0.985): a ratio moves a
  big control more pixels, so larger controls give a smaller ratio.
- Anything whose content changes size animates the size (grid rows), never pops.

## States

- Hover, highlight and open fills are a 6% foreground tint (`bg-foreground/[0.06]`), never
  `bg-muted`: muted is a fixed step for chips and wells, so a muted hover merges with them.
  Large areas (drop zones, full-width accordion rows) take a 3% tint and no darker edge.
- A tile or chip inside a hoverable area never shares the hover's colour: give it its own
  step (`bg-background` in light, `bg-muted` in dark), never an outline.
- Fields (Input, Textarea, NativeSelect, InputGroup, Select and Combobox triggers, MultiSelect,
  TagInput, NumberInput, date/time fields) share one frame:
  - rest `shadow-(--field-shadow)` on `bg-(--field)` with no border, hover `shadow-(--field-shadow-hover)`;
  - text entry on focus: `shadow-(--field-focus)`, the accent hairline and glow;
  - triggers (Select, Combobox, NativeSelect, MultiSelect) are a soft `foreground/5%` fill, 8% on hover and 10% while open, with an edge only on keyboard focus and never a halo (`fieldFrame({ kind: "trigger" })`);
  - invalid `shadow-(--field-invalid)`, focused `shadow-(--field-invalid-focus)`;
  - disabled `opacity-50` and `cursor-not-allowed`.
- Pressables (Button, Toggle, Checkbox, Switch, Radio) focus with `ring-2 ring-ring ring-offset-2
  ring-offset-background`. Checkbox, Radio and Switch take `border-destructive` on `aria-invalid`
  or Base UI's `data-invalid`. Disabled is `opacity-50` everywhere.
- Checkbox and radio rest borders are `muted-foreground/75` (3.2:1 light, 3.9:1 dark).
- A popover opened from a field anchors to the whole field and matches its width.
- Search, password, currency, phone and card fields are InputGroup recipes, not components.

## Date and time

- Fields are segmented (month, day, year, hour, minute, period). Literals are muted, empty
  segments show a placeholder, the focused segment takes a soft primary tint.
- Calendars read the month from the start edge with prev/next together at the end. Paging
  slides the weeks and caption the way they travel with a blur-fade. Today is a soft primary
  tint, selected a fill.
- Dropdown captions are month and year buttons opening a 4 by 3 month or year grid. The grid
  overlays the hidden day grid, so the calendar never resizes; cells are caption-sized pills
  (`h-7`, 13px), the page zooms out on open and back in on pick, and focus returns to the button.
- Pickers open their calendar on `ANCHORED`.

## Icons

- `@baby-ui/icons`: Solar line-duotone and linear (rounded corners), brands from Simple Icons.
- Chevrons and table-of-contents glyphs are linear, never duotone.

## OG images

- One accent mark per card (a dot, a period, a circle, a wash); canvases stay foreground and background.
- No blurred corner glows or grid-plus-glow backdrops. `tone` defaults to `neutral`.
- Colour-led templates (`og-pipes`, `og-gradient-mesh`) draw only from `--chart-1..5`.
- One design per template; a reference's look never hides behind a variant switch.
- Renderer limits: 2D transforms only, no `.ico` images, SVG colours via `currentColor`.
- Negative angles as `rotate-[-45deg]`: `-rotate-45` compiles to a calc() angle takumi drops.
- The renderer registers fonts under the exact `--font-*` family names; a miss falls back silently.
- `--font-serif` (Newsreader) exists for editorial OG cards only; UI text never uses it.
