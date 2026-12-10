import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/publications', '/speaking', '/about', '/cv']
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: route === '/publications' || route === '/speaking' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }))
}
