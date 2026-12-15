---
description: Chromium ships from Debian's repositories with Firefox ESR alongside; install Chrome, Brave or Zen, set the default browser and enable Google sign-in.
---

# Browsers

Omadeb ships with Chromium, the plain open-source build, installed as a native APT package from the Debian repositories. It's what `Shift + Super + B` opens and what web apps run inside.

## Installing Another One

_Install > Browser_ in the Omadeb Menu offers Chrome, Edge, Brave, Firefox, and Zen. From the terminal:

```bash
omadeb install browser firefox
```

Firefox ESR, Debian's own long-term build of Firefox, is preinstalled as well. Pick it as the default below if you prefer it to Chromium.

## Making One the Default

Installing a browser doesn't promote it. Go to _Setup > Defaults > Browser_, which lists only browsers you actually have and marks the current one.

```bash
omadeb default browser firefox
omadeb default browser              # print the current default
```

This sets the XDG handler and the `http`, `https`, and `text/html` associations, so anything that opens a link follows along.

## Configuration

Chromium, Chrome, Edge, and Brave get a flags file that switches them to native Wayland and enables touchpad overscroll for back and forward gestures. They also load the **Copy URL** extension, which puts the current tab's address on the clipboard with `Alt + Shift + L`.

Firefox and Zen get a `policies.json` and native Wayland mode instead, enabling VAAPI hardware video decoding, fractional scaling, and overscroll navigation. They don't get the extension.

### Signing Into a Google Account

The open-source Chromium build doesn't ship the OAuth credentials Google requires, so account sign-in fails out of the box. Add them with:

```bash
omadeb install chromium google account
```

Restart Chromium afterwards.

## Removing One

_Remove > Browser_, or `omadeb remove browser brave`. If it was the default, Omadeb resets that for you. Chromium is part of the base system and isn't in the list.
