import type { OgImageRenderer } from '@jaamd/jaad'
import { createOgImageRenderer } from '@omakasui/shared/og-image.ts'
import wordmarkSvg from './assets/wordmark.svg?raw'

// The card of each page of the manual, drawn by JAAD at build time.
const render: OgImageRenderer = createOgImageRenderer({ domain: 'omabuntu.omakasui.org', wordmarkSvg })

export default render
