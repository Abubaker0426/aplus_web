export const grades = {
  Mint: 'Almost no visible wear.',
  Excellent: 'Light marks visible on close inspection.',
  Good: 'Noticeable marks from normal use.',
  Fair: 'More obvious scratches or dents.',
} as const

export type Device = {
  id: string
  brand: string
  model: string
  storage: number
  ram: number
  condition: keyof typeof grades
  batteryHealth: number | null
  price: number | null
  status: 'Available' | 'Sold'
  images: string[]
  colour?: string | null
  wear?: string | null
  history?: string | null
  included?: string | null
  documents?: string | null
  warranty?: string | null
  inspection?: string | null
}

export type Inventory = { devices: Device[]; source: 'sample' | 'shop' | 'offline' }

export function priceLabel(price: number | null) {
  return price === null ? 'Ask for price' : '₹' + price.toLocaleString('en-IN')
}

export function batteryLabel(value: number | null) {
  return value === null ? 'Unconfirmed' : value + '%'
}

export const samples: Device[] = [
  { id: 'iphone-13', brand: 'Apple', model: 'iPhone 13', storage: 128, ram: 4, condition: 'Mint', batteryHealth: 89, price: 34500, status: 'Available', images: ['/images/preloved-iphone-13.webp'] },
  { id: 'iphone-12', brand: 'Apple', model: 'iPhone 12', storage: 128, ram: 4, condition: 'Good', batteryHealth: 86, price: 27900, status: 'Available', images: ['/images/preloved-iphone-12.webp'] },
  { id: 'galaxy-s22', brand: 'Samsung', model: 'Galaxy S22', storage: 128, ram: 8, condition: 'Mint', batteryHealth: 91, price: 29500, status: 'Available', images: ['/images/preloved-galaxy-s22.webp'] },
  { id: 'galaxy-a54', brand: 'Samsung', model: 'Galaxy A54', storage: 128, ram: 8, condition: 'Good', batteryHealth: 88, price: null, status: 'Sold', images: [] },
  { id: 'oneplus-11r', brand: 'OnePlus', model: 'OnePlus 11R', storage: 128, ram: 8, condition: 'Mint', batteryHealth: 90, price: 28900, status: 'Available', images: ['/images/preloved-oneplus-11r.webp'] },
  { id: 'oneplus-nord-3', brand: 'OnePlus', model: 'OnePlus Nord 3', storage: 256, ram: 16, condition: 'Good', batteryHealth: 84, price: null, status: 'Sold', images: ['/images/preloved-oneplus-nord-3.webp'] },
]
