# SegmentedControl
A row of 2–4 mutually exclusive options shown together, like Overview/Settings or Grid/List. `.uw-segmented` with `role="radiogroup"` and `<button role="radio" aria-checked>` children.

- The selected segment lifts to `surface` with `shadow-sm` on a `surface-sunken` track.
- **LayoutToggle** is just this control with two icon segments (grid, list) and `aria-label`s. Use real icons, not Unicode glyphs.
- Arrow keys move the selection (roving tabindex); only the selected segment is in the tab order.
- More than 4 options, or long labels: use `Select` or tabs.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `options` | `SegmentOption<V>[]` | — | `{ value, label, icon? }` |
| `value` | `V` | — | Bindable |
| `size` | `'sm' \| 'md'` | 'md' |  |
| `ariaLabel` | `string` | — | Name for the group |
