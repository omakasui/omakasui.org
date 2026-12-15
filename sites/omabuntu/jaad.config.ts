import { defineJaadConfig } from '@jaamd/jaad'
import { fonts } from '@omakasui/shared/fonts.ts'

const source = 'https://github.com/omakasui/omabuntu'

export default defineJaadConfig({
    site: 'https://omabuntu.omakasui.org',

    title: 'Omabuntu',
    description: 'Opinionated Ubuntu setup for developers.',
    lang: 'en',

    docsDir: './docs',
    routeBase: '/manual',

    theme: 'tokyo-night',
    appearance: 'dark',

    // The manual's header: search, then source/ as a tab. The landing has a header of its own.
    nav: [{ label: 'source/', href: source }],
    ui: { en: { 'search.trigger': 'search' } },
    // Named, so the git remote, this website, is not linked as the product's repository.
    social: { github: source },
    // src/jaad/DocsFrame.astro puts the Omakasui statusline in its place.
    footer: false,

    // The landing's card; each page of the manual gets its own from src/og-image.ts.
    ogImage: '/og-image.png',
    ogImageRenderer: './src/og-image.ts',
    // Workers Builds is not among the CI services JAAD reads the branch from.
    editLink: 'https://github.com/omakasui/omakasui.org/edit/main/sites/omabuntu/docs/:path',

    // favicon.svg is found in public/ by JAAD.
    head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '48x48' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
    ],

    astro: { fonts },
})
