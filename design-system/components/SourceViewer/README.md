# SourceViewer
Browse a crate's source in the docs: a file `Tree` on the left, breadcrumbs and a copy-permalink button on top, code with line numbers below. Linked lines (`#L4`) get `data-state="active"` on `accent-surface`.

- Line numbers are links; click selects, Shift-click selects a range, and the URL updates.
- Symbols in code open `HoverCard`s and link to their pages; ambiguous symbols open a small candidates `Popover`.
- Markdown files render as prose; directories render as a listing.
- The tree pane is resizable (`SplitPane`) and remembered.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `source` | `string` | — | Crate |
| `version` | `string` | — |  |
| `file` | `SourceFile` | — |  |

**Existing behaviour to reuse (not its look):** docs-kit `SourceViewer.svelte` and `source-viewer/*` (tree, breadcrumbs, code, markdown, directory, candidates).
