# CodeEditor
An editable code area for config files and expressions, styled from the tokens: `surface-sunken` ground, line numbers in `text-subtle`, the active line on a faint `accent-surface`, errors as a wavy `tone-danger` underline with a diagnostics strip under the editor. Same border and focus ring as other fields.

- Implementation: CodeMirror 6 with a theme that reads these CSS variables, so it follows all six themes. Syntax colours reuse `lens-*` and the code-block tokens.
- Bar shows the file name and language, with Format and Copy. Keyboard: Tab indents (Esc then Tab leaves the editor), ⌘/ comments, ⌘S saves.
- Validation runs as you type, but errors only show after a short pause.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `string` | — | Bindable |
| `language` | `'toml' \| 'json' \| 'yaml' \| 'properties' \| …` | — |  |
| `diagnostics` | `Diagnostic[]` | [] |  |
| `completions` | `CompletionSource` | — |  |
| `readonly` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `config/RawEditor.svelte` + `config/editor/*` (theme, languages, completions); gsm-ui `ConfigJsonEditor.svelte`; homeledger-web `FormulaEditor.svelte`.
