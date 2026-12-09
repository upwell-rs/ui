# CommandPalette
Search across everything and jump to it: guides, symbols, settings, actions. A native `<dialog>` holding `.uw-command`: a 52px input, optional filter chips, grouped results (`__group` headings, `__item` rows with icon, title with `<mark>`ed matches, mono `__path`), and a key-hint footer.

- Opens with `/` and ⌘K/Ctrl K; Escape closes. ↑/↓ move `aria-selected`; Enter opens; Tab cycles the filters.
- Results come from the matcher with its own ranges. Empty query shows recent pages.
- Status lines (loading index, no results, degraded index) sit in the list area, in `text-muted`.
- In apps the same component lists commands, with the shortcut on the right like `Menu`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `open` | `boolean` | false | Bindable |
| `search` | `(query, filter) => Result[]` | — |  |
| `filters` | `{ id, label }[]` | — |  |
| `onselect` | `(result) => void` | — |  |
| `recent` | `Result[]` | — | Shown for an empty query |

**Existing behaviour to reuse (not its look):** upwell-docs `Search.svelte` + `search/*` (dialog, listbox, filters, degraded status) and `Shortcuts.svelte`.
