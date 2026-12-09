# IconButton
A square, chromeless button for one-glyph actions: close a dialog, copy, open a menu. `.uw-icon-button` on a `<button>`.

- 32px square (`--sm` 28px), 18px icon, `text-muted` at rest and `text` on hover with a `surface-raised` fill.
- `label` is required and becomes `aria-label`. Also show it as a tooltip on hover.
- If the action needs a border to be found (e.g. next to an input), use `Button` with `--icon` instead.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `string` | — | Required accessible name |
| `size` | `'sm' \| 'md'` | 'md' |  |
| `children` | `Snippet` | — | The icon |
| `...rest` | `HTMLButtonAttributes` |  |  |
