# Accordion
Sections that expand in place: FAQs, optional detail, long settings groups. `.uw-accordion` of `__item`s separated by hairlines; each `__trigger` is a full-width button with `aria-expanded` and a chevron that turns 180°.

- Several can be open at once unless the content is truly exclusive.
- Don't hide what most readers need; accordions are for the optional and the occasional.
- Panel open/close animates height over 160ms; none with reduced motion. Content stays findable with Ctrl F (`hidden="until-found"`).

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `{ id, title, content }[]` | — |  |
| `open` | `string[]` | [] | Bindable ids |
| `multiple` | `boolean` | true |  |
