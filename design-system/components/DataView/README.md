# DataView
A collection shown as a responsive grid or a stacked list, switchable live. `.uw-dataview__head` (title + a small grid/list `SegmentedControl`) above `.uw-dataview--grid` (auto-fill, min 220px columns, `space-3` gap) or `.uw-dataview--list` (rows inside one bordered box, separated by hairlines). The caller renders each item; the same item snippet serves both layouts.

- Remember the reader's layout choice per view (`localStorage`).
- Empty state (`.uw-empty`): say what's missing and what to do, with one action. No illustrations. "No crates match "tokio"", not "Nothing here".
- Use for browsable sets (crates, projects, members). Chronological streams use `FeedItem`; tabular data with many columns uses a table.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `T[]` | — | Generic |
| `item` | `Snippet<[T, DataLayout]>` | — | Renders one item |
| `layout` | `'grid' \| 'list'` | 'grid' | Bindable |
| `getKey` | `(item, i) => key` | index |  |
| `minColumnWidth` | `string` | '220px' |  |
| `title` | `Content` | — |  |
| `showHeader` | `boolean` | true |  |
| `header` | `Snippet` | — | Replaces the default header |
| `empty` | `Snippet` | — | Shown when `items` is empty |
