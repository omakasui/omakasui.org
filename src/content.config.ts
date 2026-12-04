import type { Loader } from 'astro/loaders'
import { file } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'
import { type AptIndexRow, fetchIndexLines, groupStablePackages, parseCoreRow, parsePackagesRow } from '@/lib/apt-index'

const navLinks = defineCollection({
    loader: file('src/content/nav-links.json'),
    schema: z.object({
        id: z.string(),
        href: z.string(),
        label: z.string(),
        description: z.string().optional(),
        exact: z.boolean().default(false),
        order: z.number(),
    }),
})

const APT_PACKAGES_TSV_URL = 'https://raw.githubusercontent.com/omakasui/apt-packages/main/index/packages.tsv'
const APT_CORE_TSV_URL = 'https://raw.githubusercontent.com/omakasui/apt-omakasui/main/index/packages.tsv'

const aptPackageSchema = z.object({
    id: z.string(),
    name: z.string(),
    version: z.string(),
    suites: z.array(z.string()),
    architecture: z.array(z.string()),
    url: z.string().optional(),
})

function aptIndexLoader(name: string, url: string, parseRow: (line: string) => AptIndexRow | null): Loader {
    return {
        name,
        load: async ({ store, logger }) => {
            const lines = await fetchIndexLines(url, logger)

            // Keep the last good data when the index can't be fetched.
            if (!lines) {
                return
            }

            const rows = lines.map(parseRow).filter((row): row is AptIndexRow => {
                return row !== null
            })

            store.clear()

            for (const pkg of groupStablePackages(rows)) {
                store.set({ id: pkg.id, data: { ...pkg } })
            }
        },
    }
}

// Third-party apps, served from packages.omakasui.org.
const aptPackages = defineCollection({
    loader: aptIndexLoader('apt-packages-tsv', APT_PACKAGES_TSV_URL, parsePackagesRow),
    schema: aptPackageSchema,
})

// Omakasui's own packages, served from core.omakasui.org.
const corePackages = defineCollection({
    loader: aptIndexLoader('apt-core-tsv', APT_CORE_TSV_URL, parseCoreRow),
    schema: aptPackageSchema,
})

const projects = defineCollection({
    loader: file('src/content/projects.json'),
    schema: z.object({
        id: z.string(),
        name: z.string(),
        description: z.string(),
        installCommand: z.string().optional(),
        siteUrl: z.string().optional(),
        sourceUrl: z.string().optional(),
        manualUrl: z.string().optional(),
        hidden: z.boolean().default(false),
    }),
})

const themes = defineCollection({
    loader: file('src/content/themes.json'),
    schema: ({ image }) =>
        z.object({
            id: z.string(),
            name: z.string(),
            url: z.string(),
            image: image(),
        }),
})

export const collections = {
    navLinks,
    aptPackages,
    corePackages,
    projects,
    themes,
}
