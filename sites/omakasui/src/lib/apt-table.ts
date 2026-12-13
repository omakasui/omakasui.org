// Fills and filters the table rendered by AptPackagesTable.astro, with the packages of the archive index.
import { type AptPackage, fetchStablePackages } from '@/lib/apt-index'

export async function loadPackagesTable(table: HTMLTableElement): Promise<void> {
    const body = table.querySelector<HTMLTableSectionElement>('tbody[data-apt-rows]')
    const status = table.querySelector<HTMLTableRowElement>('tr[data-apt-status]')

    if (!body || !status) {
        return
    }

    try {
        const packages = await fetchStablePackages()

        body.replaceChildren(...packages.map(packageRow))
        status.hidden = true
    } catch (error) {
        console.error(error)
        status.cells[0].textContent = 'Could not load the package list from packages.omakasui.org. Try again later.'
    } finally {
        table.removeAttribute('aria-busy')
    }
}

// Hides the rows whose name does not match, as grep -i would, and returns how many stay visible.
export function filterPackagesTable(table: HTMLTableElement, query: string): number {
    const rows = table.querySelectorAll<HTMLTableRowElement>('tr[data-filter]')
    const empty = table.querySelector<HTMLTableRowElement>('tr[data-filter-empty]')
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
        empty.cells[0].textContent = `grep: no matches for '${query}'`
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

function packageRow(pkg: AptPackage): HTMLTableRowElement {
    const row = document.createElement('tr')
    // One line per package, as apt list prints it: a narrow screen scrolls the table.
    row.className = 'border-border hover:bg-surface-raised border-b whitespace-nowrap'
    row.dataset.filter = pkg.name

    const name = cell('py-1 pr-3')

    if (pkg.url) {
        const link = document.createElement('a')
        link.href = pkg.url
        // A package name is a file in a listing: no underline, inverse video on hover.
        link.className = 'text-green hover:bg-green hover:text-on-green no-underline'
        link.rel = 'noopener noreferrer'
        link.textContent = pkg.name
        name.append(link)
    } else {
        name.classList.add('text-green')
        name.textContent = pkg.name
    }

    const version = cell('text-ink-soft py-1 pr-3', pkg.version)
    const suites = cell('text-ink-soft py-1 pr-3', pkg.suites.join(', '))
    const architecture = cell('text-ink-soft hidden py-1 pr-3 md:table-cell', pkg.architecture.join(', '))

    row.append(name, version, suites, architecture)

    return row
}

function cell(className: string, text?: string): HTMLTableCellElement {
    const td = document.createElement('td')
    td.className = className

    if (text !== undefined) {
        td.textContent = text
    }

    return td
}
