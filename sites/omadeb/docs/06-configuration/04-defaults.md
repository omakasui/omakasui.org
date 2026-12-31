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

To install one first, use `omadeb install` with `browser`, `editor`, or `terminal` and its name, or the _Install_ menu. `omadeb remove` takes the same names, and resets the default if you remove the one selected.

## DNS

```bash
omadeb dns               # print the current provider
omadeb dns Cloudflare
```

Options are `Cloudflare` (1.1.1.1), `Google` (8.8.8.8), `DHCP` to hand resolution back to your network, and `Custom` to enter your own servers. Also at _Setup > DNS_ in the Omadeb Menu.

Your choice replaces the DNS servers your network hands out, on every connection, until you go back to `DHCP`. If you run `systemd-resolved`, Cloudflare and Google also use DNS over TLS when the server offers it, with Quad9 as the fallback.

## System Settings

A few settings apply to the whole system: programs that don't stop are closed after 5 seconds at shutdown, editors and dev servers can open and watch more files, and the function keys come first on Apple keyboards. They come from the `omadeb-settings` package, in `/usr/lib`. To change one, put a file with the same name in `/etc`, and yours wins:

```bash
echo 'fs.inotify.max_user_watches=1048576' | sudo tee /etc/sysctl.d/90-omadeb-file-watchers.conf
sudo sysctl --system
```

The Docker settings come from `omadeb-docker`, in `/etc/docker/daemon.json`. Edit that file directly: updates keep your changes.

## Other Setup

_Setup_ in the Omadeb Menu also has:

- _System_: turn suspend on or off, which also hides it from the system menu, and use Docker [without `sudo`](/manual/setup/security#docker)
- _Git_: set the name and email for your commits, and sign in to GitHub (`omadeb setup git`)
- _Config_: edit the Walker configuration or your `~/.XCompose`, and reload them

To change the folders in the app grid, drag an app onto another one, or out of its folder.

![The app grid with its folders](../images/app-grid.png)

For the icons and the About screen, see [Branding](/manual/configuration/branding).
