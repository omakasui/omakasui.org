import { fileURLToPath } from 'url'
import jaab from '@jaamd/jaab'
import tailwindcss from '@tailwindcss/vite'
// @ts-check
import { defineConfig, fontProviders } from 'astro/config'
import jaabConfig from './jaab.config'

// https://astro.build/config
export default defineConfig({
    site: 'https://omakasui.org',
    base: '/',
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'Fira Code',
            cssVariable: '--font-fira-code',
            weights: [400, 500, 600, 700],
        },
    ],
    vite: {
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
            },
        },
        build: {
            sourcemap: false,
            rollupOptions: {
                output: {
                    sourcemap: false,
                },
            },
        },
    },

    integrations: [jaab(jaabConfig)],
})
