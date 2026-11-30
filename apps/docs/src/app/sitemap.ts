import { components } from '@/content/components'
import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ui.rajatweb.io'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/get-started/', '/components/', '/metal/', '/accessibility/']
  return [...pages, ...components.map(({ slug }) => `/components/${slug}/`)].map((path) => ({
    url: `${site}${path}`,
  }))
}
