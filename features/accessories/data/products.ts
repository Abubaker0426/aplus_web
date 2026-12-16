export const categories = ['Cases & Covers', 'Tempered Glass', 'Chargers', 'Cables', 'Audio & Earbuds', 'Power banks', 'Car mounts'] as const
export type ProductCategory = (typeof categories)[number]

export type Accessory = {
  name: string
  brand: string
  category: ProductCategory
  highlight: string
  image: string
  alt: string
  price?: string
  stock?: 'In stock' | 'Out of stock'
  compatibility?: string
  warranty?: string
  colours?: string
}

export const products: Accessory[] = [
  {
    name: 'MagSafe Matte Case',
    brand: 'Spigen',
    category: 'Cases & Covers',
    highlight: 'Matte shockproof MagSafe case',
    image: '/images/accessories/magsafe-case.webp',
    alt: 'Matte navy shockproof smartphone case with a magnetic charging ring',
  },
  {
    name: 'ClearGuard Hybrid Case',
    brand: 'Spigen',
    category: 'Cases & Covers',
    highlight: 'Crystal-clear case with reinforced corners',
    image: '/images/accessories/clear-case.webp',
    alt: 'Transparent shockproof smartphone case with reinforced corners',
  },
  {
    name: 'Full-Cover 9H Glass',
    brand: 'A-Plus picks',
    category: 'Tempered Glass',
    highlight: 'Edge-to-edge tempered glass with easy-fit tray',
    image: '/images/accessories/glass-protector.webp',
    alt: 'Tempered glass screen protector with an alignment frame',
  },
  {
    name: 'PrivacyShield Glass',
    brand: 'A-Plus picks',
    category: 'Tempered Glass',
    highlight: '9H privacy glass for clearer personal space',
    image: '/images/accessories/privacy-glass.webp',
    alt: 'Dark privacy tempered glass smartphone screen protector',
  },
  {
    name: '20W USB-C PD Charger',
    brand: 'Anker',
    category: 'Chargers',
    highlight: '20W USB-C PD fast charger',
    image: '/images/accessories/usb-c-charger.webp',
    alt: 'Compact white USB-C fast charger with a cable',
  },
  {
    name: 'Braided USB-C Cable',
    brand: 'Anker',
    category: 'Cables',
    highlight: 'Durable 1 m braided USB-C to USB-C cable',
    image: '/images/accessories/braided-cable.webp',
    alt: 'Coiled dark braided USB-C charging cable',
  },
  {
    name: 'Tune Buds Wireless Earbuds',
    brand: 'JBL',
    category: 'Audio & Earbuds',
    highlight: 'Pocket-size case with rich everyday sound',
    image: '/images/accessories/wireless-earbuds.webp',
    alt: 'Black wireless earbuds beside their open charging case',
  },
  {
    name: '10,000 mAh Power Bank',
    brand: 'Anker',
    category: 'Power banks',
    highlight: 'Slim USB-C power for days on the go',
    image: '/images/accessories/power-bank.webp',
    alt: 'Slim dark graphite USB-C power bank',
  },
  {
    name: 'Magnetic Vent Mount',
    brand: 'A-Plus picks',
    category: 'Car mounts',
    highlight: 'Secure magnetic mount for hands-free navigation',
    image: '/images/accessories/car-mount.webp',
    alt: 'Compact black magnetic smartphone car vent mount',
  },
]

export const brands = Array.from(new Set(products.map(item => item.brand))).sort()
export const featured = products.find(item => item.category === 'Audio & Earbuds') ?? products[0]
