# Tree
Nested, collapsible items: the docs sidebar, symbol trees, file trees. `.uw-tree` (`role="tree"`) of `treeitem`s with `aria-expanded`; each `__row` has a chevron (groups), an optional 16px icon and the label. Nested levels are indented 16px with a guide line.

- Current item: `aria-current="page"` (navigation) or `aria-selected="true"` (selection), on `accent-surface`.
- Open the groups on the path to the current item; remember the rest per reader.
- Keys: ↑/↓ move, →/← open/close or go to parent, Home/End, type-ahead.
- File and symbol names in mono (`code`); page titles in sans. Truncate long labels with a tooltip.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `nodes` | `TreeNode[]` | — | `{ id, label, href?, icon?, children? }` |
| `current` | `string` | — |  |
| `open` | `Set<string>` | path to current | Bindable |
| `truncate` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** upwell-docs `NavigationTree.svelte` / `NavigationTreeNode.svelte`, docs-kit `SourceTree.svelte`, `SymbolsSidebar.svelte`.
