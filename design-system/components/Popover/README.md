# Popover
A small panel anchored to a trigger, for a quick interaction that doesn't deserve a page or a `Dialog`: subscribe, filter options, a month picker. `.uw-popover` on `surface`, `radius-lg`, `shadow-popover`, 200–360px wide.

- Opens on click (not hover), closes on outside click and Escape, returns focus to the trigger. The trigger carries `aria-expanded`.
- Flips to stay on screen; on narrow viewports becomes a bottom `Sheet`.
- No more than one primary action inside.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `open` | `boolean` | false | Bindable |
| `placement` | `Placement` | 'bottom-start' |  |
| `trigger` | `Snippet` | — |  |
| `children` | `Snippet` | — |  |
