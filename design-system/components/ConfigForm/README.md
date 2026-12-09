# ConfigForm
Edits a config file through a form generated from its schema: sections (`__section`), then one row per key (`__field`) with the key in mono, a description, the declared range/default (`__hint`) and the right control for its type. A Form/Raw toggle switches to a `CodeEditor` on the same file.

- Control by type: bool → `Switch`, enum → `Select`, int → `TextField` (or `NumberInput` for small ranges), string → `TextField`, long text → `Textarea`.
- Changed keys get a signal-orange edge (`data-state="dirty"`) and a "modified" badge; invalid ones `aria-invalid` with the rule in words. Changes collect in an `ActionBar`.
- Phrase ranges the way the file declares them. Keys the schema doesn't know are shown, not dropped.
- A filter input narrows by key or description.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `schema` | `ConfigSchema` | — | Sections and properties |
| `values` | `Record<string, string>` | — | Bindable |
| `dirtyKeys` | `Set<string>` | — |  |
| `issues` | `Record<string, string>` | — |  |
| `mode` | `'form' \| 'raw'` | 'form' | Bindable |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `config/ConfigForm`, `ConfigSection`, `ConfigField`, `ConfigEditorPane`; gsm-ui `schema/SchemaForm`, `SchemaField`, `SchemaHintsDisplay`; voxa desktop-app `widgets/form` (typed fields and validators).
