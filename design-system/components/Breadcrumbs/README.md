# Breadcrumbs
The path to the current page: release, section, page. `.uw-breadcrumbs` `<nav>` with an `<ol>`, `/` separators in `border-strong`, the current page last with `aria-current="page"`.

- Segments that aren't pages (sidebar groups) are plain text, not links.
- Truncate the middle with "…" when it won't fit; never the current page.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ label, href? }[]` | — | Last item is the current page |

**Existing behaviour to reuse (not its look):** upwell-docs `Breadcrumbs.svelte` and source viewer `SourceBreadcrumbs.svelte`.
