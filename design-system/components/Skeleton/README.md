# Skeleton
A placeholder in the shape of content that is still loading. `.uw-skeleton` with `--text`, `--rect` or `--circle`, plus `--animated` for a slow shimmer. **SkeletonText** is a `.uw-skeleton-text` stack of text lines with a shorter last line (68%).

- Mirror the real layout so nothing jumps when data arrives. Keep real labels and headings visible; only the data is a skeleton.
- Shimmer is 1.4s, `surface-sunken` → `surface-raised`. It stops with `prefers-reduced-motion`.
- Under ~300ms, show nothing; a flash of skeleton is worse than a short wait.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `shape` | `'text' \| 'rect' \| 'circle'` | 'text' |  |
| `width` | `string` | '100%' |  |
| `height` | `string` | '1em' / '100%' |  |
| `animated` | `boolean` | true |  |
| `lines` | `number` | 3 | SkeletonText only |
| `lastLineWidth` | `string` | '68%' | SkeletonText only |
