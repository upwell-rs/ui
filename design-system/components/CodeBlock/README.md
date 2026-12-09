# CodeBlock
Code and terminal snippets; `.uw-code` with an optional `__bar` (file name + copy button) around a `<pre>`.

- Background `surface-sunken`, `radius-md`, `code` type style (13.5/22 mono).
- Syntax colours come from Shiki's GitHub light/dark themes as today. The `lens-*` tokens colour identifiers the docs build resolved (type, callable, macro, value, module). Keep those five groups; don't add more.
- Terminal snippets: no bar, prefix commands with `<span class="prompt">$ </span>` so copying skips it.
- Inline code in prose: `.uw-code-inline`.
- Always offer copy on blocks longer than one line.
