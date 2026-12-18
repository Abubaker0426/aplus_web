import type { Metadata } from 'next'
import { shop, siteOrigin } from './shop-config'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteOrigin + path
  const image = { url: siteOrigin + '/repair-preview.jpg', width: 1200, height: 630,
    alt: 'A technician working on a phone at a repair counter' }
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', siteName: shop.name, locale: 'en_IN',
      url, title, description, images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
