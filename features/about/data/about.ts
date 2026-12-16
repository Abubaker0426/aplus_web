import type { GalleryPhoto } from '@/components/common/image-gallery'

type AboutDetails = {
  owner?: { name: string; introduction: string; photo?: string }
  history?: string
  photos: GalleryPhoto[]
}

// Add approved owner details, history and real shop photos here.
// Each photo uses { src: '/images/...', caption: '...' }.
export const about: AboutDetails = { photos: [] }

export const services = [
  { title: 'Phone repairs', href: '/services', image: '/mobile-shop-hero.png' },
  { title: 'Accessories', href: '/accessories', image: '/images/accessories-editorial.webp' },
  { title: 'Pre-loved phones', href: '/pre-loved', image: '/images/refurbished-phone-editorial.webp' },
  { title: 'Software help', href: '/software-help', image: '/images/software-help-editorial.webp' },
]
