# ValidationSummary
On submit of a long form with errors: a danger box at the top listing each problem, each linking to its field. `.uw-validation` with a title that counts ("Fix 2 fields to save") and a list.

- Receives focus on submit (`tabindex="-1"`, `role="alert"`) so keyboard and screen-reader users land on it.
- Each field still shows its own error under it (`.uw-field__error`); the summary only links.
- Only for forms longer than a screen. Short forms just show the field errors and focus the first.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `issues` | `{ field, label, message }[]` | — |  |
| `title` | `string` | 'Fix N fields' |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `ValidationSummary`.
