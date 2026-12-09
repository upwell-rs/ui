# NavItem
One row in a sidebar: the docs navigation or an app's side menu. `.uw-nav-item` (an `<a>` with `href`, else a `<button>`), grouped in `.uw-nav` with optional `__heading` labels.

- Optional 16px leading icon, optional trailing slot (`__end`) for a count or a status badge.
- Current page: `aria-current="page"` → `accent-surface` fill, `accent` text. No left-border bars.
- Nested pages: `--nested` (indented, regular weight). Two levels deep at most.
- Section headings (`.uw-nav__heading`): `caption`-sized, `text-subtle`, sentence case.
- The sidebar sits on `surface-raised` at `sidebar` width (264px).

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `label` | `Content` | — |  |
| `href` | `string` | — | Renders an `<a>` when set |
| `active` | `boolean` | false | Sets `aria-current` |
| `icon` | `Snippet` | — | Leading 16px icon |
| `end` | `Snippet` | — | Trailing count or badge |
| `nested` | `boolean` | false |  |
