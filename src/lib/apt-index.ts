// Reads the packages.tsv indexes of the two Omakasui APT repositories into one
// row per package, keeping only the stable channel.
//
// packages.omakasui.org (apt-packages), 11 fields:
//   <suite> <arch> <name> <version> <url> <size> <md5> <sha1> <sha256> <control_b64> <channel>
// core.omakasui.org (apt-omakasui), the same with the product first, 12 fields:
//   <product> <suite> <arch> <name> <version> <url> <size> <md5> <sha1> <sha256> <control_b64> <channel>

export interface AptIndexRow {
    suite: string
    arch: string
    name: string
    version: string
    controlB64: string
    channel: string
}

export interface AptPackage {
    id: string
    name: string
    version: string
    suites: string[]
    architecture: string[]
    url?: string
}

interface Logger {
    warn: (message: string) => void
}

export async function fetchIndexLines(url: string, logger: Logger): Promise<string[] | null> {
    const response = await fetch(url)

    if (!response.ok) {
        logger.warn(`Failed to fetch APT index ${url}: ${response.status} ${response.statusText}`)
        return null
    }

    const text = await response.text()
    const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().split('\n')

    return lines.filter((line) => {
        return line.trim() !== ''
    })
}

export function parsePackagesRow(line: string): AptIndexRow | null {
    const fields = line.split(/\s+/)

    if (fields.length < 11) {
        return null
    }

    const [suite, arch, name, version] = fields

    return { suite, arch, name, version, controlB64: fields[9], channel: fields[10] }
}

export function parseCoreRow(line: string): AptIndexRow | null {
    const fields = line.split(/\s+/)

    if (fields.length < 12) {
        return null
    }

    // fields[0] is the product: the suite already tells Omabuntu from Omadeb.
    const [, suite, arch, name, version] = fields

    return { suite, arch, name, version, controlB64: fields[10], channel: fields[11] }
}

// Rows are appended chronologically, so the last stable row of a package holds its latest version.
export function groupStablePackages(rows: AptIndexRow[]): AptPackage[] {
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
            id: name,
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

function homepageFromControl(controlB64: string): string | undefined {
    try {
        const control = Buffer.from(controlB64, 'base64').toString('utf8')
        const match = control.match(/^Homepage:\s*(.+)$/m)

        if (match) {
            return match[1].trim()
        }
    } catch {
        // A malformed control field only costs the link.
    }

    return undefined
}
