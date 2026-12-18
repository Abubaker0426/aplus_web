import type { GalleryPhoto } from '@/components/common/image-gallery'

type AboutDetails = {
  owner?: { name: string; introduction: string; photo?: string }
  history?: string
  photos: GalleryPhoto[]
}

// Add approved owner details, history and real shop photos here.
// Each photo uses { src: '/images/...', caption: '...' }.
export const about: AboutDetails = {
  photos: [
    { src: '/images/shop-front.webp', caption: 'A+ Mobile entrance on South Bazaar, Palayamkottai' },
    { src: '/images/shop-counter.webp', caption: 'Repair counter and microscope inside A-Plus Mobiles' },
    { src: '/images/shop-accessories.webp', caption: 'Earphones, charging cables and accessories on display' },
  ],
}

export const services = [
  { title: 'Phone repairs', href: '/services', image: '/mobile-shop-hero.webp' },
  { title: 'Accessories', href: '/accessories', image: '/images/accessories-editorial.webp' },
  { title: 'Pre-loved phones', href: '/pre-loved', image: '/images/refurbished-phone-editorial.webp' },
  { title: 'Software help', href: '/software-help', image: '/images/software-help-editorial.webp' },
]
