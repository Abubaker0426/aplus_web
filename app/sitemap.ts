import { siteOrigin as origin } from '@/lib/shop-config'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/services', '/accessories', '/pre-loved', '/software-help', '/about', '/contact']
    .map(path => ({ url: origin + path }))
}
