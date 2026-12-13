# Omakasui

A collection of post-installation scripts for Linux distributions inspired by [DHH's](https://dhh.dk) [Omacom](https://omacom.io).

This repository holds the Omakasui websites:

| Folder | Site |
| --- | --- |
| [`sites/omakasui`](sites/omakasui) | [omakasui.org](https://omakasui.org) |
| [`sites/omabuntu`](sites/omabuntu) | [omabuntu.omakasui.org](https://omabuntu.omakasui.org), the [Omabuntu](https://github.com/omakasui/omabuntu) website |
| [`sites/omadeb`](sites/omadeb) | [omadeb.omakasui.org](https://omadeb.omakasui.org), the [Omadeb](https://github.com/omakasui/omadeb) website |

## Development

```sh
pnpm install
pnpm --filter omabuntu.omakasui.org dev
pnpm build
pnpm lint
```

## Deployment

Each site is a Cloudflare Worker that serves only static assets, configured in its `wrangler.jsonc`. Workers Builds deploys it from `main`, with these settings:

- **Root directory:** `sites/<site>`
- **Build command:** `pnpm run build`
- **Deploy command:** `pnpm exec wrangler deploy`
- **Build watch paths:** `sites/<site>/*`, `pnpm-lock.yaml`

## Contributions

This is an open and evolving project, and suggestions and feedback are always welcome.

## License

The Omakasui websites are released under the [MIT License](LICENSE).
