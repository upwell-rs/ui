# ThemePicker
Lets a reader choose palette (Deep water, Open sea, Kelp) and mode (light, dark); writes `data-theme="<palette>-<mode>"` on `<html>`.

- Default: Deep water, mode from `prefers-color-scheme`. Store the choice in `localStorage` (`upwell-theme`) and apply it in an inline `<head>` script so the page never flashes the wrong theme.
- If the reader has never picked a mode, keep following the OS when it changes.
- Lives in the `SiteHeader` end slot; on narrow screens collapse to one icon button that opens a menu (`shadow-popover`).
- Swatch colours are fixed per palette (the light accent) so the picker reads the same in every theme.
- Native apps (later): the same six themes become gpui-kit theme presets.
