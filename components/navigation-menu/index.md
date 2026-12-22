---
title: Navigation Menu
description: Site navigation with hover and focus triggers and one shared panel that hangs from the bar and resizes to each trigger's content.
component: navigation-menu
category: base
tags: [navigation, menu, navbar, header]
---

A drop-in for shadcn's Navigation Menu: the same part names, plus
`navigationMenuTriggerStyle` for top-level links that should look like triggers.

`motion="flip"` (the default) tilts the panel in from its trigger; `motion="crossfade"` keeps the
quieter zoom and wide content slide.

Use `variant="framed"` when the shared panel should sit inside a soft outer frame. The frame
adds separation and depth without changing the menu's navigation or focus behaviour.

## One panel, not one popover per trigger

Every trigger shares a single viewport, hung from the bar's start edge. Moving from one trigger
to the next resizes that panel to the new content without moving it, while the content itself
cross-slides from the side the pointer came from. The bar reads as one object, not a row
of popovers opening and closing.

## Panel layouts

Compose panels from parts; widths and grids are plain classes on the content.

- `NavigationMenuFeature` leads a panel with a tinted tile: `NavigationMenuMedia` on top,
  `NavigationMenuTitle` and `NavigationMenuDescription` below, then a `variant="link"` call to action.
- `NavigationMenuLink` rows take a `NavigationMenuTitle` (a leading icon sits on its line) and a
  `NavigationMenuDescription`.
- `NavigationMenuGroup` with `NavigationMenuGroupLabel` insets a dense cluster of links beside the rows.
- `NavigationMenuFooter` closes a panel: a `variant="link"` link on one side, `variant="ghost"` links on the other.

```tsx
<NavigationMenuContent>
  <div className="grid w-[36rem] grid-cols-2 gap-2">
    <NavigationMenuFeature>
      <NavigationMenuMedia><LayersIcon /></NavigationMenuMedia>
      <NavigationMenuTitle>One platform</NavigationMenuTitle>
      <NavigationMenuDescription>Your app, its database and its files.</NavigationMenuDescription>
      <NavigationMenuLink variant="link" href="/platform">Explore <ChevronRightIcon /></NavigationMenuLink>
    </NavigationMenuFeature>
    <NavigationMenuLink href="/hosting">
      <NavigationMenuTitle><ServerIcon /> Hosting</NavigationMenuTitle>
      <NavigationMenuDescription>Deploy from Git.</NavigationMenuDescription>
    </NavigationMenuLink>
  </div>
</NavigationMenuContent>
```

## When to reach for a dropdown instead

A navigation menu is for links. If an item runs an action (sign out, duplicate, delete),
use Dropdown Menu, which gives menu semantics and roving focus over actions.
