# CopyButton
Copies a string and confirms it. A `Button` or `IconButton` whose icon swaps to a tick and label to "Copied" (in `tone-success`) for 2s, plus a `Toast` naming what was copied.

- The confirmation is the point: without it a reader can't tell a copy from a silent failure. On failure, a danger `Toast` with the text to copy by hand.
- In code blocks it's the bar's icon button; commands copy without the `$ ` prompt.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `text` | `string` | — |  |
| `label` | `string` | 'Copy' |  |
| `describes` | `string` | text | What the toast names as copied |

**Existing behaviour to reuse (not its look):** upwell-docs `CopyButton.svelte`.
