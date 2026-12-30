// @ts-check
import site from '@jaamd/site'
import { fonts } from '@omakasui/shared/fonts.ts'
import { manualFooter } from '@omakasui/shared/statusline.ts'
import { defineConfig } from 'astro/config'

const source = 'https://github.com/omakasui/omabuntu'

export default defineConfig({
    site: 'https://omabuntu.omakasui.org',
    fonts,
    integrations: [
        site({
            title: 'Omabuntu',
            description: 'Opinionated Ubuntu setup for developers.',

            theme: 'tokyo-night',
            appearance: 'dark',

            // The manual's header: search, then source/ as a tab. The landing has a header of its own.
            nav: [{ label: 'source/', href: source }],
            ui: { en: { 'search.trigger': 'search' } },
            // Named, so the git remote, this website, is not linked as the product's repository.
            social: { github: source },
            footer: manualFooter({
                name: 'omabuntu',
                source: 'https://github.com/omakasui/omakasui.org/tree/main/sites/omabuntu',
            }),

            // The landing's card; each page of the manual gets its own from src/og-image.ts.
            ogImage: '/og-image.png',
            ogImageRenderer: './src/og-image.ts',

            // favicon.svg is found in public/.
            head: [
                { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '48x48' } },
                { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
            ],

            docs: {
                routeBase: '/manual',
                // Workers Builds is not among the CI services the branch is read from.
                editLink: 'https://github.com/omakasui/omakasui.org/edit/main/sites/omabuntu/docs/:path',
            },
        }),
    ],
})
