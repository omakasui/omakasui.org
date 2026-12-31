---
title: 'Omabuntu and Omadeb 1.6: cutting back and tidying up'
description: Fewer apps and scripts, a doctor command, Docker behind your password, and where the two setups are going.
date: 2026-12-31
---

Omabuntu and Omadeb 1.6.0 are out, and a good part of the work went into taking stuff away. Along the way both had picked up a lot of apps and scripts, all borrowed from [Omarchy](https://omarchy.org) because I meant to keep up with it, and in the end I found myself maintaining them without any real need to. Partly out of a critical eye and partly because I wanted less to maintain, I went for something simpler and easier to customize.

Where I'd like to get to is having the whole setup as packages, so that it's easier to install, to maintain and also to remove. It's a long road that will probably take a lot of time, but 1.6 is a step in that direction that I'm happy to have taken, above all for my own sanity.

![The Omabuntu menu open on the desktop](./menu.png)

## Fewer options, less noise

[Steam](https://store.steampowered.com/about/), [RetroArch](https://www.retroarch.com) and [Minecraft](https://www.minecraft.net) are gone from the menu, together with [1Password](https://1password.com), [Discord](https://discord.com), [Obsidian](https://obsidian.md), [Signal](https://signal.org) and a few others. All of them are easy enough to install without my help, not to mention that every script I keep is one more that can break. The ones you already have stay where they are.

This is _Install > Service_ before and after:

![Install > Service in 1.5, with twelve entries, and in 1.6, with Bitwarden, Dropbox and Spotify](./install-service.png)

While I was at it I also fixed _Remove_, since you could already install [Spotify](https://www.spotify.com) or [VS Code](https://code.visualstudio.com) from the menu, for example, but to remove them you were on your own, while now you'll find them there too.

## Two repos for the packages

[Neovim](https://neovim.io), [Zellij](https://zellij.dev), the development tools and the apt archive had a repo each, and to make a change I often found myself having to touch more than one. Now there are only two: [omakasui-core](https://github.com/omakasui/omakasui-core), with the packages that belong to Omabuntu and Omadeb, and [omakasui-packages](https://github.com/omakasui/omakasui-packages), with the apps by other authors that I rebuild (and that I use too).

## Docker asks for your password

Until now your user was in the `docker` group, a choice that goes back to the days of [Omakub](https://omarchy.org/omakub) and is handy for forgetting about permissions, but that lets anything running as you act as root. On new installs Docker goes through sudo instead, and if you liked it better before, you can bring it back with _Setup > System > Enable Sudoless Docker_. If you're updating, nothing changes.

## Updates and checks

Updates ask for your password once, keep the computer awake until they're done, and leave alone the config files you changed.

If something still feels off, there are `omakub doctor` and `omadeb doctor`, which look at your packages, your apt sources and the state of the setup, and for each problem they find they tell you how to fix it. If you end up opening an issue, paste what they say: it saves both of us a few questions.

![The output of omakub doctor in a terminal, with every check passed](./doctor.png)

## A few fixes you may have missed

The launcher was supposed to look for files too, with the `.` prefix, but it never found any because it relies on [fd](https://github.com/sharkdp/fd), which Ubuntu and Debian install under the name `fdfind`. Neovim didn't follow the theme on new installs, while on Omadeb the notifications from our commands never arrived, since the very program that sends them was missing.

The third-party repositories that the setup adds to apt, like the ones of [Docker](https://www.docker.com) or [Brave](https://brave.com), can now provide only their own packages, while before, in theory, they could have replaced others on your system.

If you installed 1.6.0 right after it came out and Neovim complained about a missing C compiler, that's already fixed and all you need to do is update.

## Before you update

To update, run `omakub update` or `omadeb update`.

Some commands have a new name. The shortcuts follow on their own, but if a script of yours calls `omakub-install-spotify` or one of the `omakub-install-browser-*` commands, you'll have to change it by hand, and the same goes for Omadeb.

The update also removes three GNOME extensions: [Rounded Window Corners](https://github.com/flexagoon/rounded-window-corners), which unfortunately didn't apply properly to some windows, and [Undecorate](https://github.com/sunwxg/gnome-shell-extension-undecorate) and [Quick Settings Tweaks](https://github.com/qwreey/quick-settings-tweaks), which I just don't use in practice. Also, if you use a theme installed from git, Neovim and VS Code go back to their default colors, since external themes can no longer contain files that run code.

Everything else is in the release notes of [Omabuntu 1.6.0](https://github.com/omakasui/omabuntu/releases/tag/v1.6.0) and [Omadeb 1.6.0](https://github.com/omakasui/omadeb/releases/tag/v1.6.0).

## The future of Omabuntu and Omadeb

Up to now Omabuntu and Omadeb have always been setups born on top of Omakub, to which I gradually added various features from Omarchy. However, I believe they have reached a certain maturity and can move away from that base, to evolve as a proper setup of their own, designed for 2027 and the years to come.

What I'd like to avoid is adding more bloat to a system that already has enough of it, like Ubuntu or, for that matter, Debian with GNOME. That's why many of today's installers will become configurations, meaning files that let your applications interact with what you could call the "shell" of Omabuntu and Omadeb, and so change the theme, handle some shortcuts better and so on. The installation itself, I think, can be left in the hands of the user, who builds their system the way they prefer, while the setup takes care of bringing cohesion to the whole.

It also becomes much simpler for yours truly, because right now I'm in a shoving match with GNOME and Debian, when that really shouldn't be happening. Omabuntu and Omadeb should simply be a layer that sits in the middle, one that can be removed without breaking the system and that respects its LTS nature. Since they're not distros, they don't need to evolve constantly, but rather to be reliable.
