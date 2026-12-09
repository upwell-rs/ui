# SplitPane
Two panes with a draggable divider: sidebar and content, source tree and code, list and detail. `.uw-split` with a 1px `__handle` (`role="separator"`, focusable, 9px hit area) that turns `accent` on hover, focus and drag (`data-state="dragging"`).

- Arrow keys resize by 16px, Home/End to min/max, double-click restores the default width.
- The component reports a width; the app decides where to remember it.
- Clamp to `min`/`max`; collapse the pane fully only through an explicit button.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `width` | `number` | — | Bindable |
| `min / max / defaultWidth` | `number` | — |  |
| `label` | `string` | — | What's being resized |
| `start / end` | `Snippet` | — | Panes |

**Existing behaviour to reuse (not its look):** upwell-docs `PaneResizer.svelte`.
