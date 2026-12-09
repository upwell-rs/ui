# DownloadCard
One row per platform on the Download page and front-page download strip; `.uw-download` with `__icon`, `__name`, `__meta` and a button.

- Detect the visitor's OS and give only that row `uw-button--primary`; the others stay secondary.
- Meta line: architectures · version · size. Link "All releases" (GitHub Releases) under the list.
- Use generic device icons, not OS logos.
