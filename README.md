# pi-editor-scroll

A Pi extension that makes the mouse wheel scroll the prompt editor when the pointer is over it, instead of scrolling the transcript/alt screen.

### Features

- Intercepts wheel events over the editor.
- Moves the editor cursor by visual lines using Pi's native cursor movement, so wrapped lines and cursor behavior stay intact.
- Consumes wheel events even when the editor is at its top or bottom limit, preventing the transcript from scrolling.
- Composes with other editor extensions through `getEditorComponent` / `setEditorComponent`, so it can coexist with extensions such as `pi-unfold-pasted`.

### Install

Install directly from the origin repository: [github.com/stringptr/pi-editor-scroll](https://github.com/stringptr/pi-editor-scroll).

```bash
pi install git:github.com/stringptr/pi-editor-scroll
```

For local development, copy or symlink this directory into a Pi extensions directory or a project's `.pi/extensions/` directory. Restart Pi or run `/reload` to activate it.

For a quick one-off test from a checkout:

```bash
pi -e ./index.ts
```

### Limitations

- Mouse wheel handling only works in Pi's fullscreen TUI mode; regular mode leaves mouse input to the terminal.
- Wheel scrolling moves the cursor with the viewport rather than scrolling the viewport independently.
- Relies on Pi's runtime-private Editor `moveCursor` method; future Pi internals changes may break it.
- Wheel deltas are capped at 200 visual lines per event.
- No configuration options for scroll speed or behavior.
