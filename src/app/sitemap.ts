import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/fiction', '/writing', '/podcasts', '/about', '/cv']
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: route === '/writing' || route === '/podcasts' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }))
}
