---
title: 'Omabuntu and Omadeb 1.6: cutting back and tidying up'
description: Fewer apps and scripts, a doctor command, Docker behind your password, and quieter updates.
date: 2026-12-31
---

Omabuntu and Omadeb 1.6.0 are out, and a good part of the work went into taking stuff away. Along the way both had picked up a lot of apps and scripts, all borrowed from [Omarchy](https://omarchy.org) because I meant to keep up with it, and in the end I found myself maintaining them without any real need to. Partly out of a critical eye, partly because I wanted fewer scripts to look after, I chose to cut what was there in favor of something simpler and easier to customize.

![The Omabuntu menu open on the desktop](./menu.png)

## Checking the health of your setup

With less to look after, it's easier to check what the setup is responsible for, and that made room for `omakub doctor` and `omadeb doctor`. These two commands look at your packages, your apt sources and the state of the setup, and for each problem they find they tell you how to fix it. If something feels off after an update, start there. And if nothing seems to go the right way and you end up opening an issue, paste what it says: it saves both of us a few questions.

![The output of omakub doctor in a terminal, with every check passed](./doctor.png)

## Docker asks for your password

Until now your user was in the `docker` group. That choice goes back to the days of [Omakub](https://omarchy.org/omakub), and it was handy for running commands and forgetting about permissions, but it also lets anything that runs as you act as root. On new installs Docker goes through sudo instead. If you liked it better before, _Setup > System > Enable Sudoless Docker_ brings it back. If you're updating, nothing changes: you keep the group you have. Just be careful with it, because it can be a security risk.

## Fewer options, less noise

[Steam](https://store.steampowered.com/about/), [RetroArch](https://www.retroarch.com) and [Minecraft](https://www.minecraft.net) are gone from the menu, together with [1Password](https://1password.com), [Discord](https://discord.com), [Obsidian](https://obsidian.md), [Signal](https://signal.org) and a few others. All of them are easy enough to install without my help, and every script I keep is one more that can break. The ones you already have stay where they are.

This is _Install > Service_ before and after:

![Install > Service in 1.5, with twelve entries, and in 1.6, with Bitwarden, Dropbox and Spotify](./install-service.png)

For many of you this probably doesn't change much, but it's a big relief when you have to manage the menu options and, above all, keep the scripts in order.

## Quieter updates

Updates ask for your password once, keep the computer awake until they're done, and leave alone the config files you changed. Our system settings now come from a package and no longer from copies scattered in `/etc`, and if you edited one of those copies, yours wins.

## Before you update

To update, run `omakub update` or `omadeb update`.

Some commands have a new name. The shortcuts follow on their own, and your hooks warn you if they still use an old one. If a script of yours calls `omakub-install-spotify` or one of the `omakub-install-browser-*` commands, you'll have to change it by hand, and the same goes for Omadeb.

The update also removes three GNOME extensions I no longer use in the setup: [Rounded Window Corners](https://github.com/flexagoon/rounded-window-corners), [Undecorate](https://github.com/sunwxg/gnome-shell-extension-undecorate) and [Quick Settings Tweaks](https://github.com/qwreey/quick-settings-tweaks). The first one unfortunately had problems and didn't apply properly to some windows, so I'd rather leave it up to you. The other two I just don't use in practice, and they only add bulk.

If [Pinta](https://www.pinta-project.com) has disappeared from your dock in the latest releases, pin it again: its launcher was renamed along the way.

Everything else is in the release notes of [Omabuntu 1.6.0](https://github.com/omakasui/omabuntu/releases/tag/v1.6.0) and [Omadeb 1.6.0](https://github.com/omakasui/omadeb/releases/tag/v1.6.0).
