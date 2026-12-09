# Hero
The front page's opening and closing sections. **Hero** (`.uw-hero`): an optional announcement eyebrow (pill link with a "New" badge), `display` headline, an 18px lead sentence, the install command, and two buttons (primary + secondary, `--lg`). Left-aligned, max 720px. **StatStrip** (`.uw-statstrip`): 3–4 big honest numbers between hairlines. **CTA** (`.uw-cta`): a closing band on `accent-surface` with one action.

- No illustrations, gradients or tilted screenshots: the install command and real code are the visual.
- Stats must be real and current (from the registry/API at build time); drop any you can't source.
- The eyebrow links to the release or post it announces and disappears after ~2 weeks.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `title` | `string` | — |  |
| `lead` | `string` | — |  |
| `install` | `string` | — |  |
| `primary / secondary` | `{ label, href }` | — |  |
| `announcement` | `{ label, href }` | — |  |

**Existing behaviour to reuse (not its look):** momentous `modules/home/HeroSection.astro`, `StatsSection.astro`, `CTASection.astro` (Astro section pattern).
