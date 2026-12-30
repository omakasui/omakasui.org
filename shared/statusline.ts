interface Statusline {
    /** The site name, lowercase: the first segment, linking home. */
    name: string
    /** The site's source on GitHub. */
    source: string
}

/** The segments of the statusline, the same on every Omakasui site. */
export function statuslineHtml({ name, source }: Statusline): string {
    const year = new Date().getFullYear()

    return [
        `<a class="om-mode" href="/">${name}</a>`,
        `<span>© ${year} <a href="https://lucapattocchio.dev" rel="noopener">Luca Pattocchio</a> (Kasui)</span>`,
        '<span>MIT</span>',
        `<a class="om-push" href="${source}" rel="noopener"><i class="om-icon" aria-hidden="true">&#xF02A4;</i> source</a>`,
    ].join('')
}

/** The statusline as the `footer` of a manual, which has a place for one line of HTML. */
export function manualFooter(statusline: Statusline): string {
    return `<span class="om-page om-docs-status"><span class="om-status">${statuslineHtml(statusline)}</span></span>`
}
