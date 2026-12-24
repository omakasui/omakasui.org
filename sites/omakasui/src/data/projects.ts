export interface Project {
    name: string
    description: string
    sourceUrl: string
    siteUrl?: string
    manualUrl?: string
    installCommand?: string
}

// One folder per repository, sorted as tree prints them.
export const projects: Project[] = [
    {
        name: 'omabuntu',
        description: 'Opinionated Ubuntu setup for developers',
        sourceUrl: 'https://github.com/omakasui/omabuntu',
        siteUrl: 'https://omabuntu.omakasui.org',
        manualUrl: 'https://omabuntu.omakasui.org/manual',
        installCommand: 'wget -qO- https://omabuntu.omakasui.org/install | bash',
    },
    {
        name: 'omadeb',
        description: 'Opinionated Debian setup for developers',
        sourceUrl: 'https://github.com/omakasui/omadeb',
        siteUrl: 'https://omadeb.omakasui.org',
        manualUrl: 'https://omadeb.omakasui.org/manual',
        installCommand: 'wget -qO- https://omadeb.omakasui.org/install | bash',
    },
    {
        name: 'omakasui-core',
        description: 'Debian packages of Omabuntu and Omadeb: configs, settings, metapackages',
        sourceUrl: 'https://github.com/omakasui/omakasui-core',
    },
    {
        name: 'omakasui-packages',
        description: 'APT archive of apps for Omabuntu and Omadeb',
        sourceUrl: 'https://github.com/omakasui/omakasui-packages',
        siteUrl: '/apt',
        installCommand: 'wget -qO- https://omakasui.org/apt.sh | bash',
    },
    {
        name: 'omakasui.org',
        description: 'The sites of Omakasui, Omabuntu and Omadeb',
        sourceUrl: 'https://github.com/omakasui/omakasui.org',
    },
]
