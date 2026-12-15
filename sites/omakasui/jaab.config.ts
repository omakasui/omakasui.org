import { defineJaabConfig } from '@jaamd/jaab'

export default defineJaabConfig({
    site: 'https://omakasui.org',
    title: 'Omakasui',
    description: 'Releases and project news of Omakasui, Omabuntu and Omadeb.',
    lang: 'en',

    routeBase: '/blog',
    // Each post's card, and the index's; the home page keeps public/og-image.png.
    ogImageRenderer: './src/og-image.ts',
    // Posts render inside the site's own header, footer and styles.
    layout: './src/layouts/BlogLayout.astro',

    theme: 'tokyo-night',
    appearance: 'dark',

    authors: {
        kasui: { name: 'Kasui', url: 'https://lucapattocchio.dev' },
    },
    author: 'kasui',

    // Workers Builds is not among the CI services JAAB reads the branch from.
    editLink: 'https://github.com/omakasui/omakasui.org/edit/main/sites/omakasui/blog/:path',
})
