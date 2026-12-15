---
description: Set the default browser, editor and terminal with omadeb default, switch DNS to Cloudflare, Google or custom servers, and other Setup menu options.
---

# Defaults

## Browser, Editor, and Terminal

Three commands set the applications the rest of the system hands work off to. Run any of them with no arguments to print the current value.

```bash
omadeb default browser firefox
omadeb default editor code
omadeb default terminal ghostty
```

| Command                   | Accepts                                                 | Affects                                                            |
| ------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------ |
| `omadeb default browser`  | `chromium`, `chrome`, `brave`, `edge`, `firefox`, `zen` | `xdg-settings`, plus the `http`, `https`, and `text/html` handlers |
| `omadeb default editor`   | `code`, `cursor`, `zed`, `vim`, `emacs`, `nvim`         | `EDITOR` in `~/.bashrc`; `SUDO_EDITOR` follows it                  |
| `omadeb default terminal` | `alacritty`, `ghostty`, `kitty`                         | `xdg-terminal-exec`, which is what `Super + Return` calls          |

The same options are under _Setup > Defaults_ in the Omadeb Menu, which lists only the applications actually installed and marks the current one.

Changing the editor or terminal takes effect in new shells. Restart the terminal to pick it up.

To install one first, use `omadeb install browser <name>`, `omadeb install terminal <name>`, or the _Install_ menu. `omadeb remove browser <name>` uninstalls a browser and resets the default if it was the one selected.

## DNS

```bash
omadeb setup dns              # choose interactively
omadeb setup dns Cloudflare
```

Options are `Cloudflare` (1.1.1.1) and `Google` (8.8.8.8), both with DNS over TLS when the server offers it and Quad9 as the fallback, `DHCP` to hand resolution back to your network, and `Custom` to enter your own servers. Also at _Setup > DNS_ in the Omadeb Menu.

The choice is written to `systemd-resolved`. Connections managed by NetworkManager, the GNOME default on Debian, can still add the DNS servers your network hands out; set _IPv4 > DNS > Automatic_ to off for a connection in _Settings_ to stop that.

## Other Setup

_Setup_ in the Omadeb Menu also has:

- _System Sleep_: turn suspend on or off, which also hides it from the system menu
- _Folders_: add or remove app grid folders
- _Keybindings_: add or remove [custom hotkeys](/manual/configuration/extra-hotkeys)
- _Config_: edit the Walker configuration or your `~/.XCompose`, and reload them

![The app grid with its folders](../images/app-grid.png)

For the icons and the About screen, see [Branding](/manual/configuration/branding).
