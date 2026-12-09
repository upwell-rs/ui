# SiteHeader
The 60px top bar shared by the project site and the docs; `.uw-header` with `__brand`, `__nav` and `__end`.

- Brand: the mark at 26px plus "upwell" in 16px semibold. Include both mark files (`uw-mark--light`, `uw-mark--dark`) so the right one shows in each theme. The mark is provisional until the logo is final.
- Nav: Home, Docs, Blog, Download. Mark the current page with `aria-current="page"` (gets `accent-surface`).
- End: search, theme picker, GitHub link. Nothing else.
- Same header on the site and in docs so moving between them doesn't feel like leaving.
