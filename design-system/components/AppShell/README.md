# AppShell
The frame of a desktop-style app (web or native): `.uw-app` grid with a `__sidebar` (220px, `surface-raised`, `NavItem`s), a `__main` column with a 48px `Toolbar` and scrolling `__content`, and a 26px `StatusBar` across the bottom.

- **Toolbar** (`.uw-toolbar`): view title, view controls (`SegmentedControl`), spacer, then `IconButton`s for view actions. No more than ~6 controls; the rest go in a `Menu`.
- **StatusBar** (`.uw-statusbar`): passive state only (sync, connection, counts, version), 12px `text-muted`. Items may be clickable to open details, never primary actions.
- Sidebar collapses to icons at < 900px and becomes a left `Sheet` on phones. Its width is user-resizable (`SplitPane`) and remembered.
- This is the layout the gpui apps will use too: same regions, same tokens.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `sidebar` | `Snippet` | — |  |
| `toolbar` | `Snippet` | — |  |
| `statusbar` | `Snippet` | — |  |
| `children` | `Snippet` | — | Content |
| `sidebarWidth` | `number` | 220 | Bindable |

**Existing behaviour to reuse (not its look):** upwell-docs `DocsShell.svelte` / `DocsAppFrame.svelte`; homeledger-web `LedgerShell.svelte`, `Sidebar.svelte`.
