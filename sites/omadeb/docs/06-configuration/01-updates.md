---
description: Keep Omadeb and Debian current with omadeb update, why plain apt upgrade falls short, the stable, rc and dev channels, and restoring default configs.
---

# Updates

## Update your system

It is recommended that you use the custom script in _Update > Omadeb_ (`Super + Alt + Space`) to update your system and Omadeb.

This pulls the latest Omadeb code and configs, runs any pending migrations to get your system in sync with the latest, updates all system packages from Debian, the GNOME extensions and all apps installed via Flatpak.

From the terminal, `omadeb update` does the same thing.

The update asks for your password once, needs 2 GiB of free space, and keeps the computer awake until it's done. Its output is saved to `/tmp/omadeb-update.log`.

> [!warning]
> Avoid running `sudo apt upgrade` on its own. It updates packages but skips the migrations and config updates that keep your system in sync with the Omadeb release, so you can end up on new packages with old configuration.

If an update leaves the system in a bad state, see [Troubleshooting](/manual/setup/troubleshooting).

## Channels

Omadeb installs on the _stable_ channel, which tracks the `main` branch and is released only after a testing period.

The _rc_ channel tracks the `rc` branch, the release candidate of the next version, with the packages of the dev channel. It's the place to test a release before it ships.

The _dev_ channel tracks new features as they land. It's meant for developers, but it's also the right place if you want to try things early and report back.

Switch via _Update > Channel_ in the Omadeb menu, or with `omadeb channel set <stable|rc|dev>`. The APT sources follow the channel automatically, and an update runs right away.

To install straight from another channel, name its branch in the install command:

```bash
wget -qO- https://omadeb.omakasui.org/install | OMADEB_REF=rc bash
```

The packages follow the branch. `OMADEB_CHANNEL=stable` or `OMADEB_CHANNEL=dev`, next to it, picks them separately.

## Restore Default Configs

If you've customized a configuration and want to go back to the Omadeb defaults, you can restore individual configs via _Update > Config_ in the Omadeb menu. Available options include GNOME settings, GDM, keybindings, Plymouth, Starship, Tmux and Walker.

## Other Updates

The _Update_ menu also has:

- _Themes_: pull the latest version of the themes you installed from git (`omadeb theme update`)
- _Restart Walker_: if the launcher stops responding
- _Restart Audio_: if the sound stops working (PipeWire)
- _Firmware_: update the firmware with fwupd (`omadeb update firmware`)
- _Password_: change your user password
