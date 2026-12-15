---
description: Replace Omadeb's notification and top bar icons, see what the Fastfetch About screen shows, and turn a PNG or SVG into text art with omadeb transcode.
---

# Branding

The icons can be replaced. Branding files live in `~/.config/omadeb/branding/`.

The boot splash and the login screen use Omadeb's own artwork, installed with the system, and can't be changed from Omadeb. _Update > Config_ in the Omadeb Menu puts them back if something overwrote them.

![The Omadeb login screen](../images/login.png)

## About Screen

The About window (_About_ in the Omadeb Menu) shows system information with [Fastfetch](/manual/applications/tuis#fastfetch), beside the Debian logo.

> [!note]
> _Style > About_ and `omadeb branding about` write a custom logo to `~/.config/omadeb/branding/about.txt`, but the About window doesn't read that file yet, and _Restore Default_ fails. Use them once a release fixes this.

`omadeb transcode ascii` turns a PNG or SVG into text art on its own:

```bash
omadeb transcode ascii ~/logo.svg ~/logo.txt --width 54 --height 26
```

Options: `--width`, `--height`, `--mode braille|block`, `--threshold 0-100`, `--invert`. Braille packs in more detail, block reads better at small sizes.

## Icons

Two images in the same folder can be swapped out: `notify.png` for desktop notifications, and `icon-launcher.png` for the Omadeb entry in the GNOME top bar.
