# omakasui.org

The sites of Omakasui, Omabuntu and Omadeb. Part of [Omakasui](https://omakasui.org).

| Folder                             | Site                                                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [`sites/omakasui`](sites/omakasui) | [omakasui.org](https://omakasui.org)                                                                                 |
| [`sites/omabuntu`](sites/omabuntu) | [omabuntu.omakasui.org](https://omabuntu.omakasui.org), the [Omabuntu](https://github.com/omakasui/omabuntu) website |
| [`sites/omadeb`](sites/omadeb)     | [omadeb.omakasui.org](https://omadeb.omakasui.org), the [Omadeb](https://github.com/omakasui/omadeb) website         |

[`shared`](shared) holds the palette and the styles the three sites share: `tokens.css` for every site, `jaamd.css` for the Markdown of manuals and blog, `jaad.css` for the landings.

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
- **Build watch paths:** `sites/<site>/*`, `shared/*`, `pnpm-lock.yaml`

## License

MIT — see [LICENSE](LICENSE).
