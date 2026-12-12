// Fills a table rendered by AptPackagesTable.astro with the packages of the archive index.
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

function packageRow(pkg: AptPackage): HTMLTableRowElement {
    const row = document.createElement('tr')
    row.className = 'border-border hover:bg-surface-hover border-t transition-colors'
    row.dataset.filter = pkg.name

    const name = cell('text-primary px-4 py-3 font-mono whitespace-nowrap')

    if (pkg.url) {
        const link = document.createElement('a')
        link.href = pkg.url
        link.className = 'hover:underline'
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.textContent = pkg.name
        name.append(link)
    } else {
        name.textContent = pkg.name
    }

    const version = cell('text-foreground-secondary px-4 py-3', pkg.version)
    const suites = cell('text-foreground-secondary px-4 py-3', pkg.suites.join(', '))
    const architecture = cell('text-foreground-secondary hidden px-4 py-3 md:table-cell', pkg.architecture.join(', '))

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
