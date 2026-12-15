---
description: How Omadeb ships ufw with ufw-docker, no open SSH, Flatpak instead of Snap, signed APT repositories, a delay on new npm releases and encrypted disk notes.
---

# Security

## Firewall

`ufw` is enabled at the first login after installation, and starts on boot. Incoming traffic is denied, outgoing is allowed. Two exceptions are opened: port `53317` for [LocalSend](/manual/applications/desktop-tools), and DNS from the Docker bridge to the host.

Docker is locked down with [ufw-docker](https://github.com/chaifeng/ufw-docker), so publishing a container port doesn't bypass the firewall.

SSH is not open. Install and enable `openssh-server` yourself if you need it.

```bash
sudo ufw status verbose
```

## No Snap

Debian doesn't install Snap, and Omadeb doesn't add it. Flatpak with Flathub is configured instead.

## Packages

Both Omakasui APT repositories are signed. Every update makes sure both keyring packages are installed, and reinstalls them if one is missing. See [APT Repositories](/manual/configuration/apt-repository).

The command wrappers in `~/.local/bin` refuse npm versions published in the last five days, which covers most of the window in which a compromised release gets caught and pulled.

## Disk Encryption

Omadeb doesn't set up disk encryption. That's a choice you make in the Debian installer, before Omadeb runs.

If the root filesystem is on LVM or an encrypted volume, the installer skips the Plymouth boot screen customization so it cannot interfere with the unlock prompt.
