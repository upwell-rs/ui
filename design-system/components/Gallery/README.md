# Gallery
A grid of images (screenshots, media) that open in a lightbox. `.uw-gallery` auto-fill grid of 16:10 thumbnails (`radius-md`, `surface-sunken` while loading); `.uw-lightbox` is a near-black stage with a counter, close, previous/next and a caption.

- The lightbox is dark in every theme: images read best on dark. It's a `Dialog` (focus trap, Escape) with ←/→ to move.
- Thumbnails lazy-load with fixed aspect ratio so the grid never jumps. Every image has alt text; the caption can repeat it.
- In a carousel context (a hero, a mod page header), show one large image and the thumbnails as a strip.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `images` | `{ src, alt, caption?, width, height }[]` | — |  |
| `open` | `number \| null` | null | Bindable index |

**Existing behaviour to reuse (not its look):** gsm-mc-beta-ui `mod-info/ModGallery.svelte` (and the Carousel from @tosic/uikit).
