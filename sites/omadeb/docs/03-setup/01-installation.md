---
description: Install Omadeb on a fresh Debian 13 (trixie) GNOME system with a single wget command, then answer the Git prompts, reboot and check the install log.
---

# Installation

Get started with Omadeb on your fresh Debian system

## Prerequisites

- [A fresh install of Debian **13 (trixie)** or later](https://www.debian.org/distrib/) on an x86_64 computer
- A stable connection, to avoid errors when downloading apps and packages

Omadeb is designed for **GNOME**. This means your Debian installation must include a GNOME desktop environment.

- If you installed Debian using the **Live GNOME** ISO, you’re good to go.
- If you installed Debian via **NetInst**, make sure to select **GNOME** in the software selection step of the installer. Only GNOME is required, any additional tools offered during installation are entirely at your discretion.

Installation requires a freshly installed Debian system. You can try it on an existing installation, but conflicts with already installed applications and configurations may occur, and you’ll likely lose much of your customization work.

## Install

To install Omadeb, simply run the following command in your terminal:

```bash
wget -qO- https://omadeb.omakasui.org/install | bash
```

If `wget` is not installed yet, add it first with `sudo apt install wget`.

The command downloads Omadeb to your terminal and starts the installation. You'll be asked for your full name and email to configure Git, then later to confirm the extensions that will be installed: GNOME waits 25 seconds for each answer, and without one the installation stops and you have to retry it. A reboot is required at the end.

If you already have a Neovim configuration, it asks before replacing it, and keeps yours as `~/.config/nvim.backup.<timestamp>`.

**Rebooting is strongly recommended**, even just to let GNOME apply its updates.

The installer writes its log to `/var/log/omadeb-install.log`. If you encounter errors, you can consult the [dedicated section](/manual/setup/troubleshooting#installation) in **troubleshooting**.
