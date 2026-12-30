// @ts-check
import site from '@jaamd/site'
import { fonts } from '@omakasui/shared/fonts.ts'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
    site: 'https://omakasui.org',
    fonts,
    vite: {
        plugins: [tailwindcss()],
    },
    integrations: [
        site({
            title: 'Omakasui',
            description: 'Releases and project news of Omakasui, Omabuntu and Omadeb.',

            theme: 'tokyo-night',
            appearance: 'dark',

            // Each post's card, and the index's; the home page keeps public/og-image.png.
            ogImageRenderer: './src/og-image.ts',

            authors: {
                kasui: { name: 'Kasui', url: 'https://lucapattocchio.dev' },
            },

            blog: {
                routeBase: '/blog',
                // The pages are in src/pages/blog/, in the site's own layout.
                pages: false,
                author: 'kasui',
                // Workers Builds is not among the CI services the branch is read from.
                editLink: 'https://github.com/omakasui/omakasui.org/edit/main/sites/omakasui/blog/:path',
            },
        }),
    ],
})
