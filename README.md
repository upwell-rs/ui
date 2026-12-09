# upwell-rs/ui

The upwell-rs design system: tokens, component styles and component specs for the project site, the docs (upwell-docs) and, later, the native apps.

This repository is the **source of truth**. The browsable version is a Claude design system, [upwell-rs](https://claude.ai/artifact/5RaTtLMwMEcEvF91GuUDsv), synced from `design-system/` here.

## What's here

```
design-system/
  README.md              brand book: principles, colour, type, voice, iconography, page patterns
  tokens.json            all tokens (6 themes, type, spacing, radius, size, shadow); edit this
  tokens.css             generated from tokens.json; don't edit
  components/
    bundle.css           component styles as plain CSS classes (prefix uw-)
    <Component>/
      README.md          spec: when to use, rules, Svelte props API
      preview.html       live preview shown in the design system
    Cover/preview.html   design system cover
  assets/Logos/          the mark and app icon (SVG) + README
scripts/tokens.ts        build tokens.css and check contrast
adapters/
  tosic-uikit.css        upwell theme for @tosic/uikit
```

The `design-system/` folder mirrors the design system's `project/` folder 1:1, so syncing is a copy with no mapping.

## Themes

Six themes, selected with `data-theme` on `<html>`:

| Palette | Light | Dark |
|---|---|---|
| Deep water (default) | `deepwater-light` | `deepwater-dark` |
| Open sea | `opensea-light` | `opensea-dark` |
| Kelp | `kelp-light` | `kelp-dark` |

With no attribute, `:root` gets `deepwater-light`. Follow `prefers-color-scheme` with a small inline script (see `design-system/components/ThemePicker/README.md`).

## Using it

```css
@import '@upwell/ui/tokens.css';
@import '@upwell/ui/components.css';
```

```html
<html data-theme="deepwater-dark">
  <button class="uw-button uw-button--primary">Get started</button>
</html>
```

### With @tosic/uikit

`adapters/tosic-uikit.css` maps the kit's `--ui-*` tokens onto upwell's, so its components (Button, Dialog, DataGrid, CommandMenu, …) take on the upwell look in all six themes:

```css
@import '@tosic/uikit/styles';           /* the kit */
@import '@upwell/ui/tokens.css';
@import '@upwell/ui/adapters/tosic-uikit.css';
```

Set `data-ui-theme` to the same mode as `data-theme` (`light` / `dark`) so the kit's `color-scheme` matches. The adapter is a bridge for existing screens while they are rebuilt to the specs, not the end state: it only maps colours, type, radii and sizes, and where the kit's layout or behaviour differs from a spec, the spec wins.

### Svelte components

Svelte components are not in this repo yet. Each component's `README.md` specifies its props, so an implementation can follow the spec and reuse the `uw-` classes.

## Changing the design

1. Edit `design-system/tokens.json`, a component's `README.md` / `preview.html`, or `components/bundle.css`.
2. Run `bun run build`. It regenerates `tokens.css` and fails if any text/background pair drops below WCAG AA (4.5:1 text, 3:1 borders and marks) in any theme.
3. Commit, then ask Claude: *"re-sync the upwell-rs design system from upwell-rs/ui"*. It reads `design-system/` at `master` and updates the published system, keeping notes made on the page.

Edits made on the design system's page are fine for trying things. Bring them back here before the next sync (ask Claude to "pull the design system's changes into upwell-rs/ui"), or they'll be overwritten.

CI runs `bun run check` on every push and pull request. It fails when `tokens.css` is stale or contrast fails.

## Licence

MIT
