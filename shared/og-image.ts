/*
 * The social cards of the Omakasui sites, drawn at build time: the ground,
 * wordmark and `$ domain` line of each site's og-image.png, with the page's
 * title and description in place of the tagline. satori lays the card out as
 * SVG, with the text as paths; sharp turns it into a PNG.
 */
import satori from 'satori'
import sharp from 'sharp'
import firaCodeBold from './fonts/FiraCode-Bold.woff?inline'
import firaCodeRegular from './fonts/FiraCode-Regular.woff?inline'

/** The site a card belongs to. */
export interface CardSite {
    /** Its domain, as the `$` line shows it: `omabuntu.omakasui.org`. */
    domain: string
    /** The SVG of its wordmark, as `src/assets/wordmark.svg` holds it. */
    wordmarkSvg: string
}

/** What a card shows of a page. JAAD and JAAB pass their `OgImagePage`, which has these fields. */
export interface CardPage {
    title: string
    description: string
    /** The page's path, such as `/manual/setup/installation/`. */
    path: string
    /** A post's publication day. */
    date?: Date | undefined
}

const WIDTH = 1200
const HEIGHT = 630
const PADDING_X = 72
const CONTENT_WIDTH = WIDTH - 2 * PADDING_X

// The tokens of shared/tokens.css, which satori cannot read.
const COLORS = {
    bg: '#1a1b26',
    inkBright: '#e6e9fa',
    inkSoft: '#9aa2cc',
    inkMuted: '#828ab3',
}

// Fira Code is monospaced: every glyph advances 1200 of its 1950 units per em.
const ADVANCE = 1200 / 1950

const WORDMARK_HEIGHT = 56

const DESCRIPTION_SIZE = 26
const DESCRIPTION_LINES = 3
const FOOTER_SIZE = 22

/** A satori element: the object form of JSX, which this file does without. */
interface CardNode {
    type: string
    props: Record<string, unknown>
}

function h(type: string, style: Record<string, unknown>, children: unknown = null): CardNode {
    return { type, props: { style, children } }
}

/** How many characters of a monospaced line fit in `width` at `size`. */
function columnsAt(size: number, width: number = CONTENT_WIDTH): number {
    return Math.floor(width / (size * ADVANCE))
}

/** `text` cut to `maxLength` characters, with an ellipsis when anything was dropped. */
function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) {
        return text
    }
    return `${text.slice(0, maxLength - 1).trimEnd()}…`
}

/** `text` in lines of at most `columns` characters, broken between words, as
 *  satori would break them; past `maxLines`, the last line ends in an ellipsis. */
function wrapLines(text: string, columns: number, maxLines: number): string[] {
    const lines: string[] = []
    let line = ''

    for (const word of text.split(/\s+/).filter(Boolean)) {
        const candidate = line ? `${line} ${word}` : word
        if (candidate.length <= columns) {
            line = candidate
            continue
        }

        if (line) {
            lines.push(line)
        }
        line = truncate(word, columns)
    }
    if (line) {
        lines.push(line)
    }

    if (lines.length <= maxLines) {
        return lines
    }

    const kept = lines.slice(0, maxLines)
    const last = kept[maxLines - 1] ?? ''
    // The ellipsis takes the place of the last word when the line is full.
    const room = last.length < columns ? last : last.slice(0, last.lastIndexOf(' '))
    kept[maxLines - 1] = `${room.replace(/[\s.,;:!?-]+$/, '')}…`
    return kept
}

/** The title's size and lines: large on one line, smaller so a long one
 *  takes at most three. */
function titleLines(title: string): { size: number; lines: string[] } {
    for (const [size, maxLines] of [
        [64, 1],
        [56, 2],
    ] as const) {
        const lines = wrapLines(title, columnsAt(size), Number.POSITIVE_INFINITY)
        if (lines.length <= maxLines) {
            return { size, lines }
        }
    }
    return { size: 48, lines: wrapLines(title, columnsAt(48), 3) }
}

/** The page's address as the `$` line shows it, without the trailing slash. */
function addressOf(site: CardSite, page: CardPage): string {
    const path = page.path === '/' ? '' : page.path.replace(/\/$/, '')
    const address = `${site.domain}${path}`
    const day = page.date ? `  ·  ${page.date.toISOString().slice(0, 10)}` : ''

    return truncate(`$ ${address}`, columnsAt(FOOTER_SIZE) - day.length) + day
}

function dataUri(svg: string): string {
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

/** The wordmark's width at `WORDMARK_HEIGHT`, from its viewBox. */
function wordmarkWidth(svg: string): number {
    const viewBox = svg.match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/)
    if (!viewBox) {
        throw new Error('og-image: the wordmark SVG has no viewBox')
    }

    const [, width = '0', height = '1'] = viewBox
    return Math.round((Number(width) / Number(height)) * WORDMARK_HEIGHT)
}

/** Lines of text, one element each, so satori breaks them where `wrapLines` did. */
function textBlock(lines: string[], style: Record<string, unknown>): CardNode {
    const rows = lines.map((line) => {
        return h('div', {}, line)
    })

    return h('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }, rows)
}

function card(site: CardSite, page: CardPage): CardNode {
    const title = titleLines(page.title)
    const description = wrapLines(page.description, columnsAt(DESCRIPTION_SIZE), DESCRIPTION_LINES)

    const wordmark = {
        type: 'img',
        props: {
            src: dataUri(site.wordmarkSvg),
            width: wordmarkWidth(site.wordmarkSvg),
            height: WORDMARK_HEIGHT,
            style: { marginTop: 72 },
        },
    }

    const text = h(
        'div',
        {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            width: CONTENT_WIDTH,
        },
        [
            textBlock(title.lines, {
                color: COLORS.inkBright,
                fontSize: title.size,
                fontWeight: 700,
                lineHeight: 1.2,
            }),
            textBlock(description, {
                color: COLORS.inkSoft,
                fontSize: DESCRIPTION_SIZE,
                lineHeight: 1.45,
            }),
        ],
    )

    const footer = h('div', { marginBottom: 44, color: COLORS.inkMuted, fontSize: FOOTER_SIZE }, addressOf(site, page))

    // Margins rather than padding: satori adds a padding to the width it is given.
    return h(
        'div',
        {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: WIDTH,
            height: HEIGHT,
            backgroundColor: COLORS.bg,
            fontFamily: 'Fira Code',
        },
        [wordmark, text, footer],
    )
}

/** The bytes of a font Vite inlined as a data URI. */
function fontData(inlined: string): Buffer {
    const base64 = inlined.slice(inlined.indexOf(',') + 1)
    return Buffer.from(base64, 'base64')
}

const FONTS = [
    { name: 'Fira Code', data: fontData(firaCodeRegular), weight: 400 as const, style: 'normal' as const },
    { name: 'Fira Code', data: fontData(firaCodeBold), weight: 700 as const, style: 'normal' as const },
]

/** The card of `page` on `site`, as a PNG of 1200×630. */
export async function drawCard(site: CardSite, page: CardPage): Promise<Uint8Array> {
    const svg = await satori(card(site, page) as Parameters<typeof satori>[0], {
        width: WIDTH,
        height: HEIGHT,
        fonts: FONTS,
    })

    return sharp(Buffer.from(svg)).png().toBuffer()
}

/** The `ogImageRenderer` of a site: JAAD and JAAB call it for each page. */
export function createOgImageRenderer(site: CardSite) {
    return (page: CardPage): Promise<Uint8Array> => {
        return drawCard(site, page)
    }
}
