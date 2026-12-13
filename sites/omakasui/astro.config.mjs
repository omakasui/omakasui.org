// @ts-check
import jaab from '@jaamd/jaab'
import { fonts } from '@omakasui/shared/fonts.ts'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import jaabConfig from './jaab.config'

export default defineConfig({
    site: 'https://omakasui.org',
    fonts,
    vite: {
        plugins: [tailwindcss()],
    },
    integrations: [jaab(jaabConfig)],
})
