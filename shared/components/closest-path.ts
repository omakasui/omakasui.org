// The shell's correction for a mistyped path: the closest page within two edits.
const MAX_DISTANCE = 2

export function closestPath(requested: string, sitemap: string[]): string | undefined {
    const wanted = normalize(requested)
    let best: { path: string; distance: number } | undefined

    for (const path of sitemap) {
        const distance = editDistance(wanted, normalize(path))

        if (distance === 0 || distance > MAX_DISTANCE) {
            continue
        }

        if (!best || distance < best.distance) {
            best = { path, distance }
        }
    }

    return best?.path
}

function normalize(path: string): string {
    return path.toLowerCase().replace(/^\/+|\/+$/g, '')
}

// Levenshtein distance, one row at a time.
function editDistance(a: string, b: string): number {
    let previous = Array.from({ length: b.length + 1 }, (_, i) => i)

    for (let i = 1; i <= a.length; i++) {
        const current = [i]

        for (let j = 1; j <= b.length; j++) {
            const substitution = previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, substitution)
        }

        previous = current
    }

    return previous[b.length]
}
