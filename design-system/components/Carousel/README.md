# Carousel
One item at a time with previous/next and position dots: screenshots on a product page, onboarding slides. `.uw-carousel` with a `radius-lg` viewport, round nav buttons on `surface`, and dots (current one widens to an `accent` pill).

- Never auto-advance. If a design really needs it, pause on hover and focus and provide a pause button.
- Swipe on touch, arrow keys when focused. Slides keep their aspect ratio so nothing jumps.
- More than ~6 items, or items people compare: use a `Gallery` grid instead.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `items` | `T[]` | — |  |
| `item` | `Snippet<[T]>` | — |  |
| `index` | `number` | 0 | Bindable |
| `loop` | `boolean` | false |  |

**Existing behaviour to reuse (not its look):** @tosic/uikit `Carousel` (used by gsm-mc-beta-ui).
