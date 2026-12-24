// Reads what packages.omakasui.org publishes about its packages, keeping only
// the stable channel. Runs in the browser, so the list is always the archive's
// current one.

const INDEX_URL = 'https://packages.omakasui.org/index'

interface AptIndexRow {
    suite: string
    arch: string
    name: string
    version: string
    controlB64: string
    channel: string
}

interface Credit {
    license: string
    source: string
    authors: string
}

interface FrozenSuite {
    suite: string
    date: string
    reason: string
}

export interface AptPackage {
    name: string
    /** The newest one: a suite can keep an older version. */
    version: string
    /** The version of each suite. */
    suites: Map<string, string>
    architectures: Set<string>
    homepage?: string
    credit?: Credit
    frozen: FrozenSuite[]
}

export async function fetchStablePackages(): Promise<AptPackage[]> {
    const [rows, credits, frozen] = await Promise.all([fetchPackageRows(), fetchCredits(), fetchFrozenSuites()])
    const packages = groupStablePackages(rows)

    for (const pkg of packages) {
        pkg.credit = credits.get(pkg.name)
        pkg.frozen = frozen.get(pkg.name) ?? []
    }

    return packages
}

// <suite> <arch> <name> <version> <url> <size> <md5> <sha1> <sha256> <control_b64> <channel>
async function fetchPackageRows(): Promise<AptIndexRow[]> {
    const lines = await fetchLines('packages.tsv')

    return lines.map(parsePackageRow).filter((row): row is AptIndexRow => {
        return row !== null
    })
}

// <name> <license> <source> <authors>
async function fetchCredits(): Promise<Map<string, Credit>> {
    const credits = new Map<string, Credit>()

    for (const line of await fetchOptionalLines('credits.tsv')) {
        const [name, license, source, authors] = line.split('\t')

        credits.set(name, { license, source, authors })
    }

    return credits
}

// <name> <suite> <date> <reason>
async function fetchFrozenSuites(): Promise<Map<string, FrozenSuite[]>> {
    const frozen = new Map<string, FrozenSuite[]>()

    for (const line of await fetchOptionalLines('frozen.tsv')) {
        const [name, suite, date, reason] = line.split('\t')
        const suites = frozen.get(name) ?? []

        suites.push({ suite, date, reason })
        frozen.set(name, suites)
    }

    return frozen
}

async function fetchLines(file: string): Promise<string[]> {
    const url = `${INDEX_URL}/${file}`
    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`)
    }

    const text = await response.text()

    return text.split('\n').filter((line) => {
        return line.trim() !== ''
    })
}

// The packages are worth listing even when their details cannot be read.
async function fetchOptionalLines(file: string): Promise<string[]> {
    try {
        return await fetchLines(file)
    } catch (error) {
        console.error(error)

        return []
    }
}

function parsePackageRow(line: string): AptIndexRow | null {
    const fields = line.split(/\s+/)

    if (fields.length < 11) {
        return null
    }

    const [suite, arch, name, version] = fields

    return { suite, arch, name, version, controlB64: fields[9], channel: fields[10] }
}

function groupStablePackages(rows: AptIndexRow[]): AptPackage[] {
    const byName = new Map<string, AptPackage>()

    for (const row of rows) {
        if (row.channel !== 'stable' || !row.name || !row.suite) {
            continue
        }

        const version = stripSuiteSuffix(row.version, row.suite)
        const pkg = byName.get(row.name) ?? {
            name: row.name,
            version: '',
            suites: new Map<string, string>(),
            architectures: new Set<string>(),
            frozen: [],
        }

        if (isNewer(version, pkg.version)) {
            pkg.version = version
            pkg.homepage = homepageFromControl(row.controlB64)
        }

        // The architectures of a suite can differ: apt installs the newest.
        if (isNewer(version, pkg.suites.get(row.suite) ?? '')) {
            pkg.suites.set(row.suite, version)
        }

        pkg.architectures.add(row.arch)
        byName.set(row.name, pkg)
    }

    return Array.from(byName.values()).toSorted((a, b) => {
        return a.name.localeCompare(b.name)
    })
}

// "0.17.0-1+trixie" -> "0.17.0-1"
function stripSuiteSuffix(version: string, suite: string): string {
    const suffix = `+${suite}`

    if (version.endsWith(suffix)) {
        return version.slice(0, -suffix.length)
    }

    return version
}

// Numbers count as numbers: 1.10.0 is newer than 1.9.2.
function isNewer(version: string, other: string): boolean {
    return version.localeCompare(other, 'en', { numeric: true }) > 0
}

function homepageFromControl(controlB64: string): string | undefined {
    try {
        const binary = atob(controlB64)
        const bytes = Uint8Array.from(binary, (char) => {
            return char.charCodeAt(0)
        })
        const control = new TextDecoder().decode(bytes)
        const match = control.match(/^Homepage:\s*(.+)$/m)

        return match?.[1].trim()
    } catch {
        // A malformed control field only costs the link.
        return undefined
    }
}
