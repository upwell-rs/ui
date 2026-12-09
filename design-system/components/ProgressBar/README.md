# ProgressBar
A thin 6px bar showing a part of a whole: coverage, a quota, an upload. `.uw-progress` with an optional `__head` (label left, value right) above `__track` → `__fill`.

- Fill is `accent`. `--warning` / `--danger` only when the value itself is a problem (near a limit), and then the label says so too.
- Always give it `role="progressbar"` with `aria-valuenow`, and a name from the label or `ariaLabel`.
- Values in `__value` use tabular figures so they don't jiggle as they change.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `number` | — |  |
| `max` | `number` | 100 |  |
| `label` | `Content` | — | Left caption |
| `valueLabel` | `Content` | — | Right value |
| `tone` | `'accent' \| 'warning' \| 'danger'` | 'accent' |  |
| `ariaLabel` | `string` | — | When `label` isn't plain text |
