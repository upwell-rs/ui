# Agent notes for upwell-rs/ui

- `design-system/` is the source of truth for the upwell-rs design system. It mirrors the published design system's `project/` folder path for path (https://claude.ai/artifact/5RaTtLMwMEcEvF91GuUDsv).
- Edit `design-system/tokens.json`, never `design-system/tokens.css`. Run `bun run build` after any token change; `bun run check` must pass (fresh CSS, WCAG AA contrast in all six themes).
- Token names are shared with upwell-docs (`packages/docs-ui/src/styles.css`): `surface*`, `border`, `text*`, `accent*`, `tone-*`, `lens-*`. Don't rename them.
- Component styles live in `design-system/components/bundle.css` as `uw-` classes that read only tokens. No raw colours there except the fixed theme-picker swatches.
- Every component folder has a `README.md` (first sentence = summary, rules, a "Props (Svelte API)" table) and a `preview.html` (line 1 is the `<!-- @dsCard ... -->` marker).
- Syncing to the design system: copy `design-system/**` to the artifact's `project/**`. Logos under `assets/` are uploads in the artifact, recorded in its `design-system.json` index. Update `tokens.json` `meta.ref` to `master@<short sha>`.
- Voice for all copy: plain, declarative, sentence case, no exclamation marks or emoji (see `design-system/README.md`).
- Existing UI in other repos (upwell-docs, homeledger, gsm, voxa, momentous, @tosic/uikit) was built ad hoc. Use it only for behaviour; rebuild visuals to the specs here. Never copy its colours, sizes, radii, shadows or copy.
