import type { OgImageRenderer } from '@jaamd/jaab'
import { createOgImageRenderer } from '@omakasui/shared/og-image.ts'
import wordmarkSvg from './assets/wordmark.svg?raw'

// The card of each post and of the blog's index, drawn by JAAB at build time;
// pages/og/[page].png.ts draws the site's own pages with the same.
const render: OgImageRenderer = createOgImageRenderer({ domain: 'omakasui.org', wordmarkSvg })

export default render
