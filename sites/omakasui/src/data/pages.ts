/** A page of the site's own, as its `<head>` and its social card describe it. */
export interface OwnPage {
    /** Its path below the root, and the name of its card: `/og/<slug>.png`. */
    slug: string
    title: string
    description: string
}

// The blog's pages are in pages/blog/, and the home page keeps public/og-image.png.
export const ownPages = {
    manifesto: {
        slug: 'manifesto',
        title: 'Manifesto',
        description: 'The manifesto of Omakasui, what the project stands for. Still being written, one line at a time.',
    },
    projects: {
        slug: 'projects',
        title: 'Projects',
        description:
            'The Omakasui projects, one per repository: Omabuntu, Omadeb, the APT archive and the packages behind them, with source, manuals and install commands.',
    },
    apt: {
        slug: 'apt',
        title: 'APT Repository',
        description:
            'Set up the Omakasui APT repository: apps the distributions do not carry, and newer builds of the ones they do, for Ubuntu 24.04, 26.04 and Debian 13.',
    },
    themes: {
        slug: 'themes',
        title: 'Themes',
        description: 'The color themes of Omabuntu and Omadeb, each with a preview and a link to its repository.',
    },
} satisfies Record<string, OwnPage>
