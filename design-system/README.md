upwell-rs makes Rust libraries and tools for long-running services: upwell, aquifer, vetter, rupa, upwell-security and the apps built on them. The look follows the code: **calm, precise, explicit**. It's mostly quiet neutrals and one water-coloured accent, with a single spark of Rust orange.

This system covers the web: the project site (news feed, pitch, downloads) and the docs site (upwell-docs). Native apps come later. The tokens are shaped so they can become gpui-kit theme presets without renaming anything.

## Principles

1. **Content first.** Readers come for code and docs. Neutral surfaces, one accent, no decoration that doesn't carry information.
2. **Explicit over clever.** Same idea as the framework: every colour, size and radius comes from a token. If a value isn't here, it isn't part of the system.
3. **Borders, not shadows.** Structure comes from 1px `border` lines and `surface-*` steps. Shadows only mark things that float (menus, popovers).
4. **Water, subtly.** The palettes are named after water. The logo carries the motif. The UI itself has no waves, gradients or illustrations.
5. **Both modes are first-class.** Every pair is checked in light and dark. The reader's OS decides unless they pick.

## Themes

`data-theme` on `<html>` selects one of six themes: `<palette>-<mode>`.

| Palette | Accent | Character | Theme ids |
|---|---|---|---|
| **Deep water** (default) | teal | cool blue-grey neutrals | `deepwater-light`, `deepwater-dark` |
| Open sea | clear blue | plain neutral greys | `opensea-light`, `opensea-dark` |
| Kelp | sea green | warm grey neutrals | `kelp-light`, `kelp-dark` |

- Ship Deep water as the default everywhere: site, docs, social cards, app icon. Open sea and Kelp exist only behind the `ThemePicker`.
- The palette changes neutrals and `accent*`. Status `tone-*`, `signal` and the code `lens-*` colours are identical across palettes; only the mode changes them.
- Kelp is close to homeledger's look. That's why it's an option and not the default: upwell-rs should be recognisable on its own.

## Colour

Use the token, never the hex. Every text token passes 4.5:1 on the grounds named in its usage note, in all six themes. Control borders (`border-strong`) and the focus ring (`accent`) pass 3:1.

- **Grounds:** `surface` is the page. `surface-raised` is for cards, sidebars and the header. `surface-sunken` is for code, inputs and wells. Never stack more than two levels.
- **Text:** `text` for body and headings, `text-muted` for descriptions and nav, `text-subtle` for timestamps and placeholders (on `surface` and `surface-raised` only).
- **Accent:** links, the one primary button, the selected nav row (`accent-surface`), the focus ring. On an `accent` fill always use `on-accent`, never literal white, because dark themes put dark text on the lighter accent.
- **Signal (Rust orange):** the logo's node, a "New" badge, at most one highlight per view. Never for warnings or errors, which use `tone-warning` and `tone-danger`.
- **Status:** `tone-info`, `tone-success`, `tone-warning`, `tone-danger`, each with a `-surface` background. Always pair the colour with a word or icon.
- **Code:** Shiki's GitHub light/dark themes for syntax, plus the five `lens-*` colours for identifiers the docs build resolved. Keep it at five; a colour per symbol kind is harder to read than none.

## Type

System fonts everywhere (`--font-sans`, `--font-mono`). There's nothing to load, and the site and future apps feel native on each OS: SF on macOS, Segoe UI on Windows, the distro's font on Linux. Don't add a web font.

- Docs and blog body: `prose` (16/26), column max `measure` (72ch).
- UI text: `body` (14/22); `label` (14/20, medium) for buttons, nav and form labels; `small` (13/18) for metadata; `caption` (12/16) for badges only.
- Headings: `h1` 32, `h2` 24, `h3` 18, semibold with slightly tight tracking. `display` (44) is the front-page hero only.
- Code: `code` (13.5/22) in blocks, `code-inline` (0.9em) in running text.
- Sentence case for every heading, button and label. Crate names stay lowercase even at the start of a heading: "aquifer 0.3 released".

## Spacing, radius, size

- 4px base: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-6` 24 · `space-8` 32 · `space-12` 48 · `space-16` 64. Don't invent in-between values.
- Corners are soft-round: `radius-md` (8px) on controls, code blocks and callouts; `radius-lg` (12px) on cards, dialogs and windows; `radius-sm` (4px) on inline code and keys; `radius-full` on pills and dots. These match gpui-kit's defaults.
- Controls are 36px tall (`control-md`), 28px in dense toolbars (`control-sm`), 44px for the hero CTA (`control-lg`).
- Content max width `page-max` (1200px). Docs sidebar `sidebar` (264px).

## States and focus

- Hover: one step of surface (`surface` → `surface-raised`) or `accent` → `accent-hover`. No scale or lift animations. Transitions are 120ms ease, colours only.
- Focus: a 2px solid `accent` outline, offset 2px, on every interactive element, visible only for keyboard focus (`:focus-visible`).
- Selected: `accent-surface` background with `text` or `accent` text.
- Disabled: avoid. Keep controls enabled and explain on use.

## Voice

The repos already have it: short declarative sentences that state what is true and what isn't. Copy from the READMEs:

> Boilerplate should be generated. Ownership should remain explicit.

> Nothing is inferred from names. Attributes and types are the whole specification.

> An error never contains or prints the validated value.

- Say what something does, plainly. No "blazing fast", "seamless", "simply" or "just".
- Be upfront about maturity: "pre-1.0", "foundational traits only", "not implemented yet". Use the `Pre-1.0` badge or a warning callout.
- "You" for the reader, "we" sparingly for the project. No exclamation marks, no emoji in UI or docs.
- Buttons are verbs: "Get started", "Read the guide", "Download". Link text names the destination.

## Iconography

- Outline icons, 2px stroke, round caps and joins, drawn on a 24px grid and shown at 16px (buttons, inputs) or 18–20px (callouts, cards). [Lucide](https://lucide.dev) is the reference set for the web and matches gpui-kit's icon style; use it rather than mixing sets.
- Icons inherit `currentColor`. They sit before an action label and after a navigation label (arrow, external link).
- No OS or brand logos as icons. Use generic device icons for downloads and a text "GitHub" link or external-link icon for GitHub.

## Logo

The org's current mark is AI-generated: a "U" of blue and orange strands, circuit nodes, rising bars and a gear. The candidates in **Logos** keep its ideas (strands, a rising node, Rust orange) and drop the noise. **None is final yet.** Until one is chosen, use `mark-strands-*` in the header as a placeholder. Rules once chosen:

- The mark stands alone. The name is set next to it in `sans` at weight 650, never drawn into the mark.
- Use `*-on-light` on light themes and `*-on-dark` on dark themes. `app-icon-well` works on both and is the app/favicon tile.
- Minimum size 16px. Clear space equals the orange node's diameter on all sides. Don't recolour, outline, add effects or rotate.

## One design, not a collection

The existing upwell and personal projects grew their UI piece by piece: different kits, token names, radii, weights, shadows, spacing and copy styles. None of that carries over. This system replaces all of it.

- **The specs here are the source of truth.** Where a spec names existing code, that code shows *behaviour* worth keeping (keyboard handling, states, edge cases), never its look, sizes or wording.
- **Porting a component means rebuilding it to the spec:** upwell tokens only (no hex values, no Tailwind palette classes, no `--hl-*` or `--ui-*` names in component styles), the type scale, the 4px spacing steps, `radius-md` on controls and `radius-lg` on containers, `border-strong` on control edges, the focus ring, the state contract above, and the voice rules for every label.
- **No one-off variants.** If a screen needs something the spec doesn't cover, extend the spec first, then build it. Two components that look alike must be the same component.
- **@tosic/uikit through the adapter is a bridge, not the target.** It makes existing screens look like upwell while they are rebuilt; where its sizes, layouts or behaviour differ from a spec, the spec wins.

## Components

Component specs live under Components, grouped as Actions, Forms, Overlays, Navigation, Content, Data, Status, Chat, Docs, Site and App. Each spec has rules, a live preview, a Svelte props table and, where one exists, the existing code to start from.

Every component is styled by plain `uw-` classes in `components/bundle.css` that read only tokens. Their states follow one contract, so a headless layer (Svelte, Astro or anything else) only has to emit attributes:

- ARIA first: `aria-checked`, `aria-selected`, `aria-expanded`, `aria-current`, `aria-pressed`, `aria-invalid`, `aria-disabled`, `aria-sort`.
- `data-state` where ARIA has nothing: `checked | unchecked | indeterminate` (checkbox), `active` (timeline, source line), `dragging` (split pane). `data-highlighted` marks the keyboard-active item in menus and listboxes.
- No state classes (`.is-open`, `.active`). If a style needs a state, the state becomes an attribute.

## Motion

Quick and quiet. Colour and border changes 120ms ease; popovers, menus and dialogs fade and rise 8px over 160ms; sheets slide 240ms ease-out. Nothing bounces. With `prefers-reduced-motion`, movement becomes a fade and shimmer/spin stops or slows.

## Page patterns

**Project site, front page** (top to bottom):

1. `SiteHeader`.
2. Hero: `display` headline, one `prose` sentence, a terminal `CodeBlock` (`cargo add upwell`), and two buttons (primary "Get started", secondary "View on GitHub"). Left-aligned, max `measure`.
3. A short "why" with a real code sample: a `CodeBlock` next to 3–4 plain statements from the README philosophy.
4. News: the combined feed (`FeedItem` list) with filter chips and the RSS link. Show the latest 10 and link "All news".
5. Download strip: `DownloadCard` rows, the visitor's OS first.
6. Footer: crate links, RSS, GitHub, licence. `small`, `text-muted`, on `surface-raised`.

**Docs (upwell-docs):** same `SiteHeader`, left `sidebar` on `surface-raised`, content at `measure` on `surface`, an "On this page" rail on wide screens. upwell-docs already uses tokens named `surface`, `surface-raised`, `surface-sunken`, `border`, `text`, `text-muted`, `text-subtle`, `accent`, `accent-surface`, `tone-*`, `lens-*` and `radius`. This system keeps those names, so the redesign starts as a value swap in `packages/docs-ui/src/styles.css`. Then replace `light-dark()` with the `data-theme` blocks and add the new tokens (`accent-hover`, `on-accent`, `border-strong`, `signal`, the scales).
