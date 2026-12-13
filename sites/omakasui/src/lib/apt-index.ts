// Reads the packages.tsv index of packages.omakasui.org into one row per
// package, keeping only the stable channel. Runs in the browser, so the list is
// always the archive's current one. Each line has 11 fields:
//   <suite> <arch> <name> <version> <url> <size> <md5> <sha1> <sha256> <control_b64> <channel>

export const APT_PACKAGES_TSV_URL = 'https://packages.omakasui.org/index/packages.tsv'

export interface AptIndexRow {
    suite: string
    arch: string
    name: string
    version: string
    controlB64: string
    channel: string
}

export interface AptPackage {
    name: string
    version: string
    suites: string[]
    architecture: string[]
    url?: string
}

export async function fetchStablePackages(url: string = APT_PACKAGES_TSV_URL): Promise<AptPackage[]> {
    const lines = await fetchIndexLines(url)

    const rows = lines.map(parsePackagesRow).filter((row): row is AptIndexRow => {
        return row !== null
    })

    return groupStablePackages(rows)
}

async function fetchIndexLines(url: string): Promise<string[]> {
    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`Failed to fetch APT index ${url}: ${response.status} ${response.statusText}`)
    }

    const text = await response.text()
    const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().split('\n')

    return lines.filter((line) => {
        return line.trim() !== ''
    })
}

function parsePackagesRow(line: string): AptIndexRow | null {
    const fields = line.split(/\s+/)

    if (fields.length < 11) {
        return null
    }

    const [suite, arch, name, version] = fields

    return { suite, arch, name, version, controlB64: fields[9], channel: fields[10] }
}

// Rows are appended chronologically, so the last stable row of a package holds its latest version.
function groupStablePackages(rows: AptIndexRow[]): AptPackage[] {
    const byName = new Map<
        string,
        { version: string; controlB64: string; suites: Set<string>; architectures: Set<string> }
    >()

    for (const row of rows) {
        if (row.channel !== 'stable' || !row.name || !row.suite) {
            continue
        }

        const version = stripSuiteSuffix(row.version, row.suite)
        const entry = byName.get(row.name) ?? {
            version,
            controlB64: row.controlB64,
            suites: new Set<string>(),
            architectures: new Set<string>(),
        }

        entry.version = version
        entry.controlB64 = row.controlB64
        entry.suites.add(row.suite)
        entry.architectures.add(row.arch)
        byName.set(row.name, entry)
    }

    const packages: AptPackage[] = []

    for (const [name, entry] of byName) {
        packages.push({
            name,
            version: entry.version,
            suites: Array.from(entry.suites),
            architecture: Array.from(entry.architectures),
            url: homepageFromControl(entry.controlB64),
        })
    }

    return packages
}

// "0.17.0-1+trixie" -> "0.17.0-1"
function stripSuiteSuffix(version: string, suite: string): string {
    const suffix = `+${suite}`

    if (version.endsWith(suffix)) {
        return version.slice(0, -suffix.length)
    }

    return version
}

// Only http(s) links: the page turns this field into an <a href>.
function homepageFromControl(controlB64: string): string | undefined {
    try {
        const binary = atob(controlB64)
        const bytes = Uint8Array.from(binary, (char) => {
            return char.charCodeAt(0)
        })
        const control = new TextDecoder().decode(bytes)
        const match = control.match(/^Homepage:\s*(.+)$/m)

        if (!match) {
            return undefined
        }

        const homepage = new URL(match[1].trim())

        if (homepage.protocol === 'https:' || homepage.protocol === 'http:') {
            return homepage.href
        }
    } catch {
        // A malformed control field or URL only costs the link.
    }

    return undefined
}
