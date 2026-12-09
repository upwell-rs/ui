# TableOfContents
The "On this page" rail beside a guide, read from the rendered headings (h2, h3). `.uw-toc` with a left hairline; the section in view gets `aria-current="true"` in `accent` with an accent rule.

- Shown at ≥1200px wide; below that it moves into the mobile nav `Sheet`.
- Tracks the section at the top third of the viewport; clicking scrolls smoothly and updates the URL hash.
- Hide it on pages with fewer than three headings.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `article` | `HTMLElement` | — | Where headings are read from |
| `key` | `string` | — | Changes on navigation |
| `levels` | `number[]` | [2, 3] |  |

**Existing behaviour to reuse (not its look):** upwell-docs `TableOfContents.svelte`.
