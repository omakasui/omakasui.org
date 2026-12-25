---
description: Replace the Plymouth boot splash, GDM login screen, product name and notification icons with your own colors and logos, or have them follow a theme.
---

# Branding

The boot splash, the login screen, the product name, and the icons can all be replaced. Branding files live in `~/.config/omakub/branding/`.

The simplest route is to follow a theme: _Style > Plymouth_ in the Omabuntu Menu, or `omakub theme set splash "Tokyo Night"`. See [Themes](/manual/essentials/themes). The rest of this page is for picking colors and logos by hand.

## Boot Splash

Arguments are a background color, a text color, and a PNG logo:

```bash
omakub plymouth set '#1d2021' '#ebdbb2' logo.png
omakub refresh plymouth   # back to the Omabuntu default
```

Setting the boot splash also syncs the login screen to the same colors and logo.

> [!note]
> Plymouth changes rebuild the initramfs and need `sudo`. On systems with LVM or disk encryption the boot splash stays as it is, to keep the unlock prompt safe, and only the login screen changes.

## Login Screen

The GDM login screen can be set on its own. The background takes a hex color or an image path:

```bash
omakub gdm set '#1e1e2e' logo.png
omakub gdm set ~/Pictures/wallpaper.png logo.png
omakub refresh gdm   # back to the Omabuntu default
```

![The default Omabuntu login screen](../images/login.png)

## Product Name

`~/.config/omakub/branding/brand` holds the name shown in the Omabuntu Menu and in notifications. Change the text in that file to rename them.

## About Screen

The About window (_About_ in the Omabuntu Menu) shows system information with [Fastfetch](/manual/applications/tuis#fastfetch), beside the Ubuntu logo.

_Style > About_ puts text art of yours in place of the logo: write it by hand with _Edit Text_, or make it from a PNG or SVG in `~/Pictures` with _Set From Image_. _Restore Default_ goes back to the Ubuntu logo. The art is saved in `~/.config/omakub/branding/about.txt`.

`omakub transcode ascii` turns a PNG or SVG into text art on its own:

```bash
omakub transcode ascii ~/logo.svg ~/logo.txt --width 54 --height 26
```

Options: `--width`, `--height`, `--mode braille|block`, `--threshold 0-100`, `--invert`. Braille packs in more detail, block reads better at small sizes.

## Icons

Two images in the same folder can be swapped out: `notify.png` for desktop notifications, and `icon-launcher.png` for the Omabuntu entry in the GNOME top bar.
