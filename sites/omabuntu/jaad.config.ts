import { defineJaadConfig } from '@jaamd/jaad'
import { fontProviders } from 'astro/config'

export default defineJaadConfig({
    site: 'https://omabuntu.omakasui.org',

    title: 'Omabuntu',
    description: 'Opinionated Ubuntu setup for developers.',
    lang: 'en',

    tailwind: true,

    nav: [
        { label: 'manual/', href: '/manual' },
        { label: 'omakasui.org', href: 'https://omakasui.org' },
    ],

    docsDir: './docs',
    routeBase: '/manual',

    theme: 'tokyo-night',
    appearance: 'dark',

    social: { github: 'https://github.com/omakasui/omabuntu' },

    ogImage: '/og-image.png',
    // Workers Builds is not among the CI services JAAD reads the branch from.
    editLink: 'https://github.com/omakasui/omakasui.org/edit/main/sites/omabuntu/docs/:path',
    footer: [
        `© ${new Date().getFullYear()} <a href="https://lucapattocchio.dev">Luca Pattocchio</a> (Kasui)`,
        '<a href="https://omakasui.org">omakasui.org</a>',
        'MIT',
        '<a href="https://github.com/omakasui/omakasui.org/tree/main/sites/omabuntu">source</a>',
    ].join(' · '),

    head: [
        {
            tag: 'link',
            attrs: {
                rel: 'stylesheet',
                href: 'https://www.nerdfonts.com/assets/css/webfont.css',
            },
        },
        {
            tag: 'link',
            attrs: {
                rel: 'icon',
                href: '/android-chrome-192x192.png',
                type: 'image/png',
                sizes: '192x192',
            },
        },
        {
            tag: 'link',
            attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        },
    ],

    astro: {
        fonts: [
            {
                provider: fontProviders.google(),
                name: 'Fira Code',
                cssVariable: '--font-fira-code',
                weights: [400, 500, 600, 700],
            },
        ],
    },
})
