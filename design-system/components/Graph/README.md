# Graph
A canvas of nodes and edges: crate dependencies, CI pipelines, service maps. `.uw-graph` on `surface` with a dot grid (`border` dots, 16px pitch); nodes are small cards on `surface-raised` with `border-strong` borders and connection handles; edges are `border-strong` curves, `accent` when active, dashed `tone-danger` when failed. Zoom/fit controls bottom left.

- Built on @xyflow/svelte, themed by mapping its `--xy-*` variables to these tokens.
- Node content stays short: a status dot, a name, one meta line. Details open in a `Sheet`.
- Selected node: `aria-selected` (accent ring). Every graph also offers a list or table view of the same data for keyboard and screen-reader users.
- Layout automatically (left-to-right for pipelines); let people drag, and remember positions.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `nodes` | `GraphNode[]` | — |  |
| `edges` | `GraphEdge[]` | — |  |
| `selected` | `string` | — | Bindable |
| `layout` | `'lr' \| 'tb' \| 'manual'` | 'lr' |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `graph` (+ `styles/graph.css`, @xyflow/svelte).
