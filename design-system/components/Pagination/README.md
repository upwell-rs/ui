# Pagination
Moves through pages of a long list: news archive, search results. `.uw-pagination` `<nav>` of 32px links; current page `aria-current="page"` on `accent-surface`.

- Show first, last, and two around the current page; "…" for the gaps.
- Every page is a real URL (`?page=3`), so it works without JavaScript and can be shared.
- For feeds, a "Load more" button is often better; for tables, page size + range ("21–40 of 230") in `.uw-table-bar`.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `page` | `number` | — | Bindable |
| `total` | `number` | — | Page count |
| `href` | `(page) => string` | — |  |
