# Banner
A full-width notice at the top of a page or app about the page as a whole: an old release, a pre-release, maintenance. `.uw-banner` under the header; `tone-warning` by default, `--info` for announcements.

- One sentence and one link. Dismissible unless it's about the content being wrong (an old release).
- One banner at a time. Notices about a section of content are `Callout`s; responses to an action are `Toast`s.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `tone` | `'info' \| 'warning' \| 'danger'` | 'warning' |  |
| `dismissible` | `boolean` | false |  |
| `children` | `Snippet` | — |  |

**Existing behaviour to reuse (not its look):** docs-kit `ReleaseNotice.svelte`.
