---
description: Cascadia Mono Nerd Font is the terminal default; switch font and size across Alacritty, Ghostty and kitty, or install JetBrains Mono and iA Writer Mono.
---

# Fonts

Omadeb uses _Cascadia Mono Nerd Font_ for the terminal and code editor. The system interface keeps GNOME's default fonts.

Pick a Nerd Font variant if you switch: the prompt, the Omadeb Menu, and most TUIs use its glyphs for icons, and a font without them shows boxes.

## Changing the Font

_Style > Font_ in the Omadeb Menu switches the terminal font, and _Style > Font > Size_ adjusts the size. The change applies to Alacritty, Ghostty, and kitty at once, and Neovim and the TUIs follow since they run inside the terminal. Ghostty needs a restart to pick it up. Other applications, such as VSCode, keep their own font setting.

```bash
omadeb font list                            # every monospace font on the system
omadeb font current
omadeb font set "CaskaydiaMono Nerd Font"
omadeb font size current
omadeb font size set 10
```

## Installing More

_Install > Style > Font_ offers a few well-known families:

| Name             | Font                                             |
| ---------------- | ------------------------------------------------ |
| `jetbrains-mono` | JetBrains Mono                                   |
| `iafonts`        | iA Writer Mono                                   |
| `cascadia-mono`  | Cascadia Mono Nerd Font (the default)            |
| `mscore`         | Microsoft core fonts, for document compatibility |

```bash
omadeb install font jetbrains-mono
omadeb remove font jetbrains-mono
```

If the font doesn't switch on its own after installing, pick it from _Style > Font_. Remove them again from _Remove > Style > Font_.

Any font you drop into `~/.local/share/fonts` shows up in `omadeb font list` after `fc-cache -f`.

To run something whenever the font changes, install a `font-set` [hook](/manual/configuration/hooks).
