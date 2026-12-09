# Select
A labelled native `<select>` for picking one of a short list. `.uw-select` wraps the `<select>` and a 16px chevron icon.

- Native on purpose: it gets the OS picker on mobile and is accessible for free. Reach for a combobox only when the list needs search (over ~15 options).
- Same height, border and focus as `TextField`. Use `SegmentedControl` instead when there are 2–4 options and they should all be visible.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `Content` | — |  |
| `options` | `SelectOption<V>[]` | — | `{ value, label }` |
| `value` | `V` | — | Bindable; generic over the value type |
| `...rest` | `HTMLSelectAttributes` |  |  |
