import type { ImageMetadata } from 'astro'
import floridaMan from '@/assets/themes/florida-man.png'
import rosePineDark from '@/assets/themes/rose-pine-dark.png'
import synthwave84 from '@/assets/themes/synthwave84.png'

export interface Theme {
    name: string
    url: string
    image: ImageMetadata
}

export const themes: Theme[] = [
    {
        name: 'Florida Man',
        url: 'https://github.com/omakasui/omakasui-florida-man-theme',
        image: floridaMan,
    },
    {
        name: 'Rosé Pine Dark',
        url: 'https://github.com/omakasui/omakasui-rose-pine-dark-theme',
        image: rosePineDark,
    },
    {
        name: "Synthwave '84",
        url: 'https://github.com/omakasui/omakasui-synthwave84-theme',
        image: synthwave84,
    },
]
