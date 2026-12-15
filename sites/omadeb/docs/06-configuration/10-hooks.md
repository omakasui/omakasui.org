---
description: Run your own Bash scripts when a theme is applied, the font changes or an update finishes, through theme-set, font-set and post-update hook directories.
---

# Hooks

Hooks let you run your own script when Omadeb does something. They are Bash scripts: Omadeb runs each one with `bash`, so the executable bit and the shebang line are ignored. To use another language, call it from the script.

| Hook          | Runs when                 | Receives                              |
| ------------- | ------------------------- | ------------------------------------- |
| `theme-set`   | A theme is applied        | The theme slug, such as `tokyo-night` |
| `font-set`    | The monospace font is set | The font name                         |
| `post-update` | An update has finished    | Nothing                               |

## Adding a Hook

Hooks live in `~/.config/omadeb/hooks/<hook>.d/`. Every file in there runs, in alphabetical order, and files ending in `.sample` are skipped. A single file at `~/.config/omadeb/hooks/<hook>` also runs, before the directory.

```bash
omadeb hook install theme-set ~/my-theme-script
```

A hook that fails prints a message but does not stop the operation that triggered it. `theme-set` hooks run silently, so their output and that message don't show up: test them with `omadeb hook`, as below.

## Example

`~/.config/omadeb/hooks/theme-set.d/sync-wezterm`:

```bash
#!/bin/bash

# $1 is the theme slug, such as tokyo-night
echo "theme = \"$1\"" > ~/.config/wezterm/theme.lua
```

Each `.d` directory ships a working `.sample` file. Drop the extension to activate it.

Test without switching themes back and forth:

```bash
omadeb hook theme-set tokyo-night
```
