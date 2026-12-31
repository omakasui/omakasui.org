---
description: 'How Omabuntu hardens Ubuntu: ufw with ufw-docker, no Snap, signed APT repositories, a five-day delay on new npm releases, and disk encryption notes.'
---

# Security

## Firewall

`ufw` is enabled during installation, and starts on boot. Incoming traffic is denied, outgoing is allowed. Two exceptions are opened: port `53317` for [LocalSend](/manual/applications/desktop-tools), and DNS from the Docker bridge to the host.

Docker is locked down with [ufw-docker](https://github.com/chaifeng/ufw-docker), so publishing a container port doesn't bypass the firewall.

SSH is not open. Install and enable `openssh-server` yourself if you need it.

```bash
sudo ufw status verbose
```

## Docker

Docker goes through `sudo`. Your user is not in the `docker` group, which amounts to root without a password, and Lazydocker asks for your password when you open it with `Super + Shift + D`.

If you'd rather use Docker without `sudo`, _Setup > System > Enable Sudoless Docker_ in the Omabuntu Menu adds you to the group, after a warning. The same from the terminal:

```bash
omakub setup security sudoless-docker
omakub remove security sudoless-docker   # back to sudo
```

> [!note]
> Omabuntu 1.5 and earlier added you to the group, and updating doesn't take you out of it. `omakub doctor` tells you if you're still there.

## No Snap

Snap is purged during installation, and an APT pin keeps a later dependency from pulling it back in. Flatpak with Flathub is configured instead.

## Packages

Both Omakasui APT repositories are signed. Every update makes sure both keyring packages are installed, and reinstalls them if one is missing. See [APT Repositories](/manual/configuration/apt-repository). The repositories of other vendors, such as Docker, Google Chrome, or Spotify, can only install their own packages.

The command wrappers in `~/.local/bin` refuse npm versions published in the last five days, which covers most of the window in which a compromised release gets caught and pulled.

## Disk Encryption

Omabuntu doesn't set up disk encryption. That's a choice you make in the Ubuntu installer, before Omabuntu runs.

If the root filesystem is on LVM or an encrypted volume, the installer skips the Plymouth boot screen customization so it cannot interfere with the unlock prompt.
