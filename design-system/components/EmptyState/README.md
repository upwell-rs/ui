# EmptyState
What to show where content will be: a first-run list, a search with no results, a filtered view with nothing left. `.uw-empty` (dashed `border-strong` box, or `--plain` inside a card): a small icon tile, a headline that names the space or the next step, one sentence, one or two actions.

- First run: an invitation ("Create your first server"), primary action.
- No results: say what was searched and offer to clear filters. Never "Nothing here yet".
- Errors are not empty states: use `QueryState`.
- No illustrations or mascots.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `icon` | `Snippet` | — |  |
| `actions` | `Snippet` | — |  |
| `plain` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `EmptyState`; gsm-ui `ConfigEmptyState.svelte`.
