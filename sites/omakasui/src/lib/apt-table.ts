// Fills and filters the table rendered by AptPackagesTable.astro, with the packages of the archive index.
import { type AptPackage, fetchStablePackages } from '@/lib/apt-index'

// A package name is a file in a listing: no underline, inverse video on hover.
const nameLink = 'text-green hover:bg-green hover:text-on-green no-underline'

export async function loadPackagesTable(table: HTMLElement): Promise<void> {
    const body = table.querySelector<HTMLElement>('[data-apt-rows]')
    const template = table.querySelector<HTMLTemplateElement>('template[data-apt-row]')
    const status = table.querySelector<HTMLElement>('[data-apt-status]')

    if (!body || !template || !status) {
        return
    }

    try {
        const packages = await fetchStablePackages()
        const rows = packages.map((pkg) => {
            return packageRow(template, pkg)
        })

        body.replaceChildren(...rows)
        status.hidden = true
    } catch (error) {
        console.error(error)
        status.textContent = 'Could not load the package list from packages.omakasui.org. Try again later.'
    } finally {
        table.removeAttribute('aria-busy')
    }
}

// Hides the rows whose name does not match, as grep -i would, and returns how many stay visible.
export function filterPackagesTable(table: HTMLElement, query: string): number {
    const rows = table.querySelectorAll<HTMLElement>('[data-filter]')
    const empty = table.querySelector<HTMLElement>('[data-filter-empty]')
    const matches = matcher(query)
    let visible = 0

    for (const row of rows) {
        row.hidden = !matches(row.dataset.filter ?? '')

        if (!row.hidden) {
            visible++
        }
    }

    if (empty) {
        empty.hidden = visible > 0 || !query
        empty.textContent = `grep: no matches for '${query}'`
    }

    return visible
}

// A regular expression when the query is one, plain text otherwise.
function matcher(query: string): (text: string) => boolean {
    try {
        const pattern = new RegExp(query, 'i')

        return (text) => {
            return pattern.test(text)
        }
    } catch {
        const needle = query.toLowerCase()

        return (text) => {
            return text.toLowerCase().includes(needle)
        }
    }
}

function packageRow(template: HTMLTemplateElement, pkg: AptPackage): DocumentFragment {
    const row = template.content.cloneNode(true) as DocumentFragment
    const source = pkg.credit?.source ?? ''
    const sourceText = source.replace(/^https?:\/\//, '')

    row.querySelector<HTMLElement>('[data-filter]')!.dataset.filter = pkg.name
    fill(row, 'name', link(pkg.name, pkg.homepage, nameLink))
    fill(row, 'version', pkg.version)

    fill(row, 'suites', suitesText(pkg))
    fill(row, 'frozen', frozenText(pkg))
    fill(row, 'architectures', Array.from(pkg.architectures).join(', '))
    fill(row, 'license', pkg.credit?.license)
    fill(row, 'authors', pkg.credit?.authors)
    fill(row, 'source', link(sourceText, source))

    return row
}

// Puts a value in its place, or removes the line of a detail the package does not have.
function fill(row: DocumentFragment, field: string, value: string | Node | undefined): void {
    const place = row.querySelector<HTMLElement>(`[data-field="${field}"]`)

    if (value) {
        place?.append(value)
    } else {
        place?.closest('[data-detail]')?.remove()
    }
}

// "noble (1.3.1-1), resolute, trixie": the version only where it is not the row's.
function suitesText(pkg: AptPackage): string {
    const suites = Array.from(pkg.suites, ([suite, version]) => {
        return version === pkg.version ? suite : `${suite} (${version})`
    })

    return suites.join(', ')
}

function frozenText(pkg: AptPackage): string {
    const suites = pkg.frozen.map(({ suite, date, reason }) => {
        return `${suite} since ${date}: ${reason}`
    })

    return suites.join('; ')
}

// Plain text without a web address: the lists come from the archive, not from this site.
function link(text: string, url?: string, className = ''): string | HTMLAnchorElement {
    if (!url || !/^https?:\/\//.test(url)) {
        return text
    }

    const anchor = document.createElement('a')
    anchor.href = url
    anchor.className = className
    anchor.rel = 'noopener noreferrer'
    anchor.textContent = text

    return anchor
}
