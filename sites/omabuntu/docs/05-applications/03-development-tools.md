---
description: Mise, Docker and the GitHub CLI come preinstalled; add language runtimes, Docker databases and editors like VSCode or Zed from the Omabuntu Menu.
---

# Development Tools

Mise, Docker, and the GitHub CLI are installed on every Omabuntu system, along with the latest Node.js through Mise.

Language runtimes are optional. _Install > Development_ in the Omabuntu Menu covers Ruby on Rails, Node.js, Bun, Deno, Go, PHP, Python, Elixir and Phoenix, Zig, Rust, Java, .NET, OCaml, Clojure, and Scala, or use `omakub install dev-env <name>` and `omakub remove dev-env <name>`. The compilers and libraries a runtime needs are installed along with it.

_Install > Development > Databases_ runs MySQL, PostgreSQL, MariaDB, Redis, MongoDB, or MSSQL in a Docker container set up for development, also available as `omakub install docker-dbs`.

## Editors

Omabuntu ships with Neovim. For something more mainstream, _Install > Editor_ offers VSCode, Zed, and Doom Emacs. VSCode follows the active Omabuntu theme.

Set the system-wide default with _Setup > Defaults > Editor_ or `omakub default editor code`. That's what `$EDITOR` and `Shift + Super + N` use. See [Defaults](/manual/configuration/defaults).

## Mise

[Mise](https://mise.jdx.dev) is a multi-runtime version manager. It handles Ruby, Node.js, Python, Go, and many others from a single tool, replacing rbenv, nvm, pyenv, and similar per-language tools.

Install runtimes per-project with a `.mise.toml` or `.tool-versions` file:

```bash
mise use ruby@3.4
mise use node@22
```

Or globally:

```bash
mise use -g ruby@3.4
```

Omabuntu creates `~/Work` with a `.mise.toml` that adds each project's `./bin` to the `PATH`, for every project under that folder.

## Docker

[Docker](https://docker.com) and Docker Compose are installed from the official Docker APT repository as part of the base system. Docker goes through `sudo`; to use it without, see [Security](/manual/setup/security#docker).

It starts the first time you use it rather than at boot, and your containers come back with it. To have it running from boot instead:

```bash
sudo systemctl enable docker.service
```

Use [Lazydocker](/manual/applications/tuis) as a TUI front-end for managing containers, or `Super + Shift + D`.

## GitHub CLI

[GitHub CLI](https://cli.github.com) (`gh`) brings GitHub workflows into the terminal: creating pull requests, reviewing, cloning, and more.

Authenticate once:

```bash
gh auth login
```
