import { file } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'
import { collections as blogCollections } from './blog-collections.js'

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
    projects,
    themes,
    ...blogCollections,
}
