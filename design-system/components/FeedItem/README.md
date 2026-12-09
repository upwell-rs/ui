# FeedItem
One entry in the combined news feed on the front page: date, linked title, type badge, one-line summary. `.uw-feed` (a `<ul>`) of `.uw-feed-item` rows, with `.uw-feed-head` holding filter chips and the RSS link.

- Date column is fixed (96px), `small`, `text-subtle`, tabular numbers, format `9 Dec 2026`.
- One type badge per item: Release (`--accent`), Blog (plain), Security (`--danger`). Add `--signal` "New" only to the newest item.
- Summary is one sentence from the feed's description; truncate, never show raw HTML.
- Filters are `.uw-chip` buttons with `aria-pressed`. The RSS link sits top-right and links the feed for the current filter.
- On narrow screens the date moves above the title (single column).
