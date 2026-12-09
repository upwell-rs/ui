# SiteFooter
The footer for the project site and docs. `.uw-footer` on `surface-raised`: the brand and one sentence, three link columns (Crates, Resources, Project), and a legal line.

- Links only; no newsletter forms or social icons. RSS is always listed.
- Columns stack on phones (brand first).

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `columns` | `{ title, links: { label, href }[] }[]` | — |  |
