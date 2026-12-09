# Textarea
Multi-line text entry. `.uw-textarea` inside a `.uw-field`, same border, radius and focus as `TextField`; 96px minimum height, vertical resize only.

- `--code` for config, TOML and expressions (from homeledger's FormulaEditor): mono font on `surface-sunken`.
- With a limit, show `__count` ("42 / 500") under the field; turn it `tone-danger` only past the limit.
- Grow with content up to ~12 lines, then scroll.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `string` | '' | Bindable |
| `label` | `Content` | — |  |
| `rows` | `number` | 4 |  |
| `maxlength` | `number` | — | Shows the counter |
| `code` | `boolean` | false | Mono style |
| `autogrow` | `boolean` | true |  |

**Existing behaviour to reuse (not its look):** homeledger-web `FormulaEditor.svelte` for the code variant.
