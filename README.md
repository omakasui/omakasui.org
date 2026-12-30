# omakasui.org

The sites of Omakasui, Omabuntu and Omadeb. Part of [Omakasui](https://omakasui.org).

| Folder                             | Site                                                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [`sites/omakasui`](sites/omakasui) | [omakasui.org](https://omakasui.org)                                                                                 |
| [`sites/omabuntu`](sites/omabuntu) | [omabuntu.omakasui.org](https://omabuntu.omakasui.org), the [Omabuntu](https://github.com/omakasui/omabuntu) website |
| [`sites/omadeb`](sites/omadeb)     | [omadeb.omakasui.org](https://omadeb.omakasui.org), the [Omadeb](https://github.com/omakasui/omadeb) website         |

[`shared`](shared) is the workspace package `@omakasui/shared`, the Omakasui design system as the three sites use it:

- `tokens.css`, `components.css`: palette, type and the `om-*` components;
- `components/`, `layouts/Page.astro`: Prompt, statusline, Wordmark, InstallBox, Listing, NotFound, JsonLd and the page around them; the rest of the `<head>` comes from the `Meta` of `@jaamd/site`;
- `fonts/`, `fonts.ts`: Fira Code and the Nerd Font icon subset, self-hosted; the static `.woff` files only feed the social cards;
- `og-image.ts`: the social cards, drawn at build time with satori and sharp. Each site's `src/og-image.ts` is its `ogImageRenderer`, for the pages of the manual or of the blog; omakasui.org draws its own pages with it in `src/pages/og/[page].png.ts`. The home pages keep `public/og-image.png`;
- `jaamd.css`: the Markdown of manuals and blog; `manual.css`: the manuals;
- `statusline.ts`: the statusline, as a component's and as the `footer` of the manuals.

`sites/omakasui/public/omabuntu` and `omadeb` are the old install addresses, `wget -qO- https://omakasui.org/omabuntu | bash`, kept for the links that still use them.

## Development

```sh
pnpm install
pnpm --filter omabuntu.omakasui.org dev
pnpm build
pnpm check
pnpm lint
pnpm format
```

## Deployment

Each site is a Cloudflare Worker that serves only static assets, configured in its `wrangler.jsonc`. Workers Builds deploys it from `main`, with these settings:

- **Root directory:** `sites/<site>`
- **Build command:** `pnpm run build`
- **Deploy command:** `pnpm exec wrangler deploy`
- **Build watch paths:** `sites/<site>/*`, `shared/*`, `pnpm-lock.yaml`

## License

MIT — see [LICENSE](LICENSE).
