---
description: The core.omakasui.org and packages.omakasui.org repositories, their keyring packages and source files, and the stable and dev suites behind each channel.
---

# APT Repositories

Omadeb maintains two APT repositories for packages Debian doesn't carry, or carries in an older version.

| Repository              | Contains                                                                      |
| ----------------------- | ----------------------------------------------------------------------------- |
| `core.omakasui.org`     | Packages installed on every system, such as `omadeb-walker` and `omadeb-nvim` |
| `packages.omakasui.org` | Optional packages, and newer builds where Debian's version lags               |

Both are configured during installation by two keyring packages, `omakasui-archive-keyring` and `omakasui-core-archive-keyring`, which install the signing keys and the sources. Every update runs `omadeb update keyring`, which reinstalls them if one is missing. The keys live in `/usr/share/keyrings/`, the sources in `/etc/apt/sources.list.d/omakasui.sources` and `omakasui-core.sources`.

If an installation or an update stops with `jwt:expired` or `403 Forbidden`, run it again: download links can expire after 5 minutes on a slow connection, and what was already downloaded is kept.

## Release Channels

Both repositories have a **stable** and a **dev** suite for each release, such as `trixie` and `trixie-dev`. Switching via _Update > Channel_ in the Omadeb Menu updates both sources: the stable channel uses the stable suites, the rc and dev channels the dev suites. See [Channels](/manual/configuration/updates#channels).

```bash
omadeb version channel   # stable, dev, or both suites when they differ
```
