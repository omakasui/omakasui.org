---
description: Recover a broken system with omadeb reinstall, collect diagnostics with omadeb debug, retry a failed install and know what to expect from Walker on X11.
---

# Troubleshooting

If you encounter any errors, this section is a good place to start troubleshooting. For questions that aren't about something being broken, see the [FAQ](/manual/setup/faq).

## I broke my system with an update

`omadeb reinstall` restores the default packages and configs. Your own files are untouched, but customized Omadeb configs are overwritten. To reset a single config instead, use _Update > Config_ in the Omadeb Menu.

A config reset from _Update > Config_ keeps the previous file next to it, as `<file>.bak.<timestamp>`.

## Diagnostics

`omadeb doctor` checks packages, APT sources, migrations, theme and font, Docker, and the login screen. It changes nothing, and every problem comes with the command that fixes it, so it's the first thing to run.

`omadeb debug` collects system state into `/tmp/omadeb-debug.log`: the Omadeb branch, the Debian release and kernel, CPU, memory, disks and PCI devices, kernel messages, the warnings and errors of the current boot, and the packages you installed. Attach it when reporting an issue.

```bash
omadeb debug              # write the log, then upload, view or save it
omadeb debug --print      # write it and print it
omadeb debug --no-sudo    # skip the dmesg section, no sudo needed
```

Without `--print`, it asks what to do with the log: upload it to [0x0.st](https://0x0.st) for a link that expires after 24 hours, view it, or save a copy in the current directory.

The output of the last `omadeb update` is kept in `/tmp/omadeb-update.log`, until the next reboot.

## Expired Downloads

If an installation or an update stops with `jwt:expired` or `403 Forbidden`, run it again. Download links can expire after 5 minutes, which is not always enough on a slow connection, and what was already downloaded is kept.

## Installation

### Installation Failed

If installation fails, choose _Retry installation_. To run it again later:

```bash
bash ~/.local/share/omadeb/install.sh
```

The log of the failed run is in `/var/log/omadeb-install.log`.

### Permission Issues

Ensure you have sudo privileges:

```bash
sudo -v
```

### LVM and Disk Encryption

If the root filesystem is on LVM or an encrypted volume, the installer will not apply the Plymouth customization.

This is intentional. Encrypted setups require an early password prompt during boot, and overriding the default Plymouth behavior can interfere with that flow. To avoid breaking the unlock process, the installer skips the Plymouth customization whenever `/etc/fstab` mounts a device-mapper volume, encrypted or not.

The system will boot normally using the default configuration required for encrypted volumes.

## Known Issue

### `X11` and `Walker`

`Walker` works correctly on both _Wayland_ and _X11_ sessions.

Under _X11_ Walker runs as a regular window, which doesn't resize itself to its content: Omadeb sizes the menus and pickers up front so every entry is visible. Some visual styles may still not be applied exactly as intended, which can make it look slightly less polished than under Wayland, but functionality is not affected.

If you are using _Wayland_, you will get the intended visual experience. On _X11_, expect small cosmetic differences only.
