---
description: Add or remove custom GNOME keyboard shortcuts with omakub gnome keybinding add and drop, by name or picked from a list, without editing config files.
---

# Extra Hotkeys

Omabuntu registers custom GNOME shortcuts through two commands, so there is no need to edit configuration files by hand.

```bash
omakub gnome keybinding add <name> <command> <keybinding>
omakub gnome keybinding drop <name>
```

For example:

```bash
omakub gnome keybinding add "Zed" "zeditor" "<Super><Control>z"
omakub gnome keybinding drop "Zed"
```

Run `omakub gnome keybinding add` with no arguments to be prompted for the three values interactively, and `omakub gnome keybinding drop` with no arguments to pick the shortcuts to remove from a list.

Adding a shortcut that reuses an existing key combination replaces the old one. Removing is by name, not by key combination, and removes every shortcut with that name.

> [!note]
> Custom keybindings are reset by _Update > Config > Keybindings_ in the Omabuntu Menu, which restores the Omabuntu defaults.
