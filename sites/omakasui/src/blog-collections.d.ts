import type { defineCollection } from 'astro:content'

// Declared by hand: when astro check infers JAAB's own types, the site's
// ContentConfig turns into any and every collection loses its types.
export declare const collections: Record<'blogPosts' | 'blogIndex', ReturnType<typeof defineCollection>>
