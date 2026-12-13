import { fontProviders } from 'astro/config'

// A local file of one family, typed as Astro expects: at least one per family.
interface LocalVariant {
    src: [URL]
    weight: string
    style: 'normal'
    unicodeRange?: [string, ...string[]]
}

const file = (name: string) => {
    return new URL(`./fonts/${name}.woff2`, import.meta.url)
}

const firaCode: [LocalVariant] = [{ src: [file('FiraCode-VF')], weight: '300 700', style: 'normal' }]

// Only the icon code points, so text never falls back to this font.
const nerdSymbols: [LocalVariant] = [
    {
        src: [file('SymbolsNerdFontMono-Omakasui')],
        weight: '400',
        style: 'normal',
        unicodeRange: ['U+E000-F8FF', 'U+F0000-FFFFD'],
    },
]

// One face for everything, self-hosted: Fira Code, and the Nerd Font subset for the icons.
export const fonts = [
    {
        provider: fontProviders.local(),
        name: 'Fira Code',
        cssVariable: '--font-fira-code',
        fallbacks: ['monospace'],
        options: { variants: firaCode },
    },
    {
        provider: fontProviders.local(),
        name: 'Symbols Nerd Font Mono',
        cssVariable: '--font-nerd-symbols',
        fallbacks: [],
        options: { variants: nerdSymbols },
    },
]
