# HoverCard
A rich preview that opens when hovering or focusing a link: a symbol in a code block, a crate, a person. `.uw-hovercard` (360px) with a `__head` on `surface-raised` (kind badge + name) and a `__body` (signature, one-paragraph summary, metadata badges).

- Opens after 500ms hover or on focus; stays open while the pointer is over it so it can be read and its links clicked.
- Shows only data that's already loaded (the docs resolve symbol data at build time). Never a spinner inside.
- Touch: tap opens the link; the preview isn't needed.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `anchor` | `HTMLElement` | — |  |
| `data` | `SymbolCardData` | — |  |
| `openDelay` | `number` | 500 | ms |

**Existing behaviour to reuse (not its look):** upwell-docs `SymbolCard.svelte`.
