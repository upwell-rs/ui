# QueryState
How a view shows the states of data it fetches: loading, error, empty, refreshing over stale data. Not a widget so much as a rule set, with `.uw-state` for full errors and `.uw-stale` for "refreshing" hints.

- **Loading (first time):** `Skeleton` in the shape of the content; nothing for the first 300ms.
- **Refreshing:** keep showing the last data and put a small `.uw-stale` hint (12px spinner + "Refreshing") in the header. Never flash empty.
- **Error with old data:** keep the data, show a `Toast` or inline note with Retry.
- **Error without data:** `.uw-state` in place of the content: what failed, the reason in plain words, Retry.
- **Empty:** `.uw-empty` (see DataView): what's missing and what to do.
- The same states apply in the native apps.

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `state` | `{ status, data?, error? }` | — | From the query layer |
| `loading / error / empty` | `Snippet` | defaults |  |
| `children` | `Snippet<[data]>` | — |  |

**Existing behaviour to reuse (not its look):** gpui-fetch `QueryState` (stale data kept on refetch and failure) for the native side.
