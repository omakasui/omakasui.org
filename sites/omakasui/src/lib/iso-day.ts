/** A date as a terminal lists it: 2026-11-22, in UTC as the frontmatter's days are. */
export function isoDay(date: Date): string {
    return date.toISOString().slice(0, 10)
}
