import type { PromptLink } from '@omakasui/shared/components/Prompt.astro'

export interface Section extends PromptLink {
    description: string
}

// The tabs of the Prompt and the sitemap, in this order.
export const home: Section = {
    href: '/',
    label: '~/',
    description: 'The home of omakasui.org',
    exact: true,
}

export const sections: Section[] = [
    { href: '/manifesto', label: 'manifesto/', description: 'What Omakasui stands for' },
    { href: '/blog', label: 'blog/', description: 'Releases and project news' },
    { href: '/projects', label: 'projects/', description: 'Source, manuals and install commands' },
    { href: '/apt', label: 'apt/', description: 'Install and update everything via apt' },
    { href: '/themes', label: 'themes/', description: 'Color themes for Omabuntu and Omadeb' },
]
