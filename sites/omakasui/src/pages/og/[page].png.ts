import type { OwnPage } from '@/data/pages'
import type { APIRoute, GetStaticPaths } from 'astro'
import { ownPages } from '@/data/pages'
import render from '@/og-image'

// The cards of the site's own pages, drawn as JAAB draws the blog's.
export const getStaticPaths: GetStaticPaths = () => {
    return Object.values(ownPages).map((page) => {
        return { params: { page: page.slug }, props: { page } }
    })
}

export const GET: APIRoute = async ({ props }) => {
    const { page } = props as { page: OwnPage }

    const png = await render({
        kind: 'index',
        title: page.title,
        description: page.description,
        siteTitle: 'Omakasui',
        path: `/${page.slug}`,
        locale: 'en',
        trail: [],
    })

    return new Response(png as BodyInit, {
        headers: { 'Content-Type': 'image/png' },
    })
}
