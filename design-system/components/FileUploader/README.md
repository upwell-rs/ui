# FileUploader
Picks files with the native file input. `button` variant: a secondary `Button` labelled with the action ("Upload config"). `dropzone` variant: `.uw-dropzone`, a dashed `border-strong` box that is also a clickable label for the same input, and that turns `accent` while dragging (`data-dragging="true"`). Chosen files are listed in `.uw-files` rows with a size and a remove `IconButton`.

- The hint states what is accepted ("TOML or YAML, up to 1 MB each") and the input's `accept` enforces it.
- Validation errors appear under the zone as `.uw-field__error`, naming the file.
- Keyboard: the zone is focusable through its input and opens the picker on Enter/Space.
- (Replaces homeledger's deprecated `FileDropzone`.)

## Props (Svelte API)

| Prop | Type | Default | |
|---|---|---|---|
| `files` | `File[]` | [] | Bindable |
| `variant` | `'button' \| 'dropzone'` | 'button' |  |
| `label` | `Content` | — |  |
| `hint` | `Content` | — |  |
| `showFiles` | `boolean` | true |  |
| `...rest` | `HTMLInputAttributes` |  | `accept`, `multiple`, … |
