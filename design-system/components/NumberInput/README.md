# NumberInput
A number with − / + step buttons. `.uw-stepper` with two buttons around a centred `<input inputmode="numeric">`.

- Use for small integers people nudge (threads, retries, quantity). Large or precise numbers: a plain `TextField` with a unit suffix.
- Arrow up/down step by `step`, Shift for ×10. Clamp to `min`/`max` on blur and say so in the help text.
- Tabular figures so the width doesn't jump.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `number` | — | Bindable |
| `min / max` | `number` | — |  |
| `step` | `number` | 1 |  |
| `label` | `Content` | — |  |
| `format` | `(n) => string` | — | Display formatting |
