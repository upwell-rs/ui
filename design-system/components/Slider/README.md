# Slider
Pick a value on a continuous range where the exact number matters less than its position: cache size, opacity, zoom. Track, `accent` range, an 18px thumb with `role="slider"`, the current value top-right.

- Always show the value as text. Pair with a `NumberInput` when exact entry matters.
- Keys: arrows by `step`, Page Up/Down by 10×, Home/End to the ends.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `number \| [number, number]` | — | Bindable; a pair for a range |
| `min / max / step` | `number` | 0 / 100 / 1 |  |
| `label` | `Content` | — |  |
| `format` | `(n) => string` | String |  |
