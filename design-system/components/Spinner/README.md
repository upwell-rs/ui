# Spinner
An indeterminate loading indicator for short waits with no known progress. `.uw-spinner` (16px, `--lg` 24px): a `border` ring with an `accent` arc, 700ms per turn.

- Inside a button while its action runs: keep the button's width, swap the icon for the spinner, change the label to the progressive form ("Publishing").
- Content areas loading for more than ~300ms use `Skeleton`, not a spinner. Known progress uses `ProgressBar`.
- `role="status"` with an `aria-label`; slows down with reduced motion instead of stopping.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `size` | `'md' \| 'lg'` | 'md' |  |
| `label` | `string` | 'Loading' |  |
