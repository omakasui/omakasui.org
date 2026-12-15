---
description: Cycle each theme's wallpapers with Super + Ctrl + Space, add your own images to the theme's folder, or set one directly with omadeb theme bg set.
---

# Backgrounds

Each theme ships its own set of background images. Cycle through them with `Super + Ctrl + Space`, or pick one from _Style > Background_ in the Omadeb Menu, which shows a preview of each image.

## Adding Your Own

Your images live in `~/.config/omadeb/backgrounds/[theme]`. To add one to the _nord_ theme, drop the file into `~/.config/omadeb/backgrounds/nord`. It joins the rotation immediately.

The easiest way to reach the right folder is _Install > Style > Background_, which opens the folder for the active theme in the file manager. From there, open a second window with `Super + Shift + F` and copy your image in.

Recognized formats: `jpg`, `jpeg`, `png`, `gif`, `bmp`, `webp`.

## Setting One Directly

```bash
omadeb theme bg set ~/Pictures/wallpaper.jpg
omadeb theme bg set ~/Pictures/wallpaper.jpg centered   # how it fits the screen
omadeb theme bg next
```

The second argument is GNOME's picture option: `zoom` (the default), `centered`, `scaled`, `stretched`, `wallpaper`, `spanned`, or `none`.

If you're looking for high-quality wallpapers, a large curated collection is available in the [dharmx/walls repository](https://github.com/dharmx/walls) on GitHub.
