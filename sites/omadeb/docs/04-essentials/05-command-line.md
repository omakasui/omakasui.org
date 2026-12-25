---
description: Every Omadeb Menu action is also an omadeb <group> <command> call, with self-documenting help, bash tab completion and a table of everyday commands.
---

# Command Line

Everything the Omadeb Menu does is also a command.

```bash
omadeb <group> <command> [args...]
```

The individual binaries it dispatches to are still on your `PATH`, so `omadeb theme set` and `omadeb-theme-set` are the same thing.

## Discovery

The CLI documents itself, so you rarely need to look a command up here.

```bash
omadeb                     # overview and the list of groups
omadeb theme               # every command in the theme group
omadeb theme set --help    # usage, arguments, examples
omadeb commands            # every command, one per line
omadeb commands --all      # include hidden internal commands
omadeb commands --json     # machine-readable, for scripting
omadeb commands --markdown # a Markdown table of every command
omadeb commands --check    # validate the command metadata and routes
```

Tab completion is enabled in bash for groups, commands, and their arguments.

## Everyday Commands

| Command                         | Action                                   |
| ------------------------------- | ---------------------------------------- |
| `omadeb update`                 | Update Omadeb and system packages        |
| `omadeb update firmware`        | Update the firmware with fwupd           |
| `omadeb version`                | Show the installed version               |
| `omadeb channel set <channel>`  | Switch to the stable, rc or dev channel  |
| `omadeb theme list`             | List available themes                    |
| `omadeb theme current`          | Show the active theme                    |
| `omadeb theme set <name>`       | Apply a theme                            |
| `omadeb theme install <url>`    | Install a theme from a git repository    |
| `omadeb theme update`           | Update the themes installed from git     |
| `omadeb theme bg next`          | Cycle to the next background             |
| `omadeb font set <name>`        | Set the terminal font                    |
| `omadeb default browser <name>` | Set the default browser                  |
| `omadeb env set <name> <value>` | Set an environment variable in `.bashrc` |
| `omadeb tui install`            | Add a launcher for a terminal app        |
| `omadeb reminder <minutes>`     | Set a reminder                           |
| `omadeb transcode`              | Transcode a picture or video             |
| `omadeb share file`             | Send a file with LocalSend               |
| `omadeb doctor`                 | Check the system and suggest the fixes   |
| `omadeb debug`                  | Collect diagnostics for a bug report     |
| `omadeb menu`                   | Open the Omadeb Menu                     |

Commands that need root prompt for `sudo` themselves.
