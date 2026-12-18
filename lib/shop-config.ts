export const siteOrigin = 'https://aplus-mobiles.tirunelvelis.workers.dev'

const phone = process.env.NEXT_PUBLIC_SHOP_PHONE?.trim() ?? '+91 73977 10704'
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '917397710704'
const emails = [...new Set([
  process.env.NEXT_PUBLIC_SHOP_EMAIL?.trim() ?? 'aplusmobile7397a@gmail.com',
  process.env.NEXT_PUBLIC_SHOP_SECONDARY_EMAIL?.trim() ?? 'ahmedakhil323@gmail.com',
].filter(value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)))]
const address = process.env.NEXT_PUBLIC_SHOP_ADDRESS?.trim() ?? '22, South Bazaar, Palayamkottai, Tirunelveli - 627002'
const map = process.env.NEXT_PUBLIC_SHOP_MAP_URL?.trim()
// Use the shared place pin, independent of the map's camera position.
const mapQuery = process.env.NEXT_PUBLIC_SHOP_ADDRESS || map ? address : '8.7227986,77.7366821'
const open = 8
const close = 22

export function hourLabel(hour: number) {
  return (hour % 12 || 12) + (hour < 12 ? ' am' : ' pm')
}

export const shop = {
  name: 'A-Plus Mobiles',
  instagram: 'https://www.instagram.com/a_plus.mobile_shop/',
  open, close, timeZone: 'Asia/Kolkata',
  hours: hourLabel(open) + ' to ' + hourLabel(close),
  phone: phone && /^\+?\d{7,15}$/.test(phone.replace(/[\s().-]/g, '')) ? phone : undefined,
  whatsapp: whatsapp && /^[1-9]\d{6,14}$/.test(whatsapp) ? whatsapp : undefined,
  email: emails[0],
  emails,
  mapQuery,
  address,
  landmark: process.env.NEXT_PUBLIC_SHOP_LANDMARK?.trim(),
  parking: process.env.NEXT_PUBLIC_SHOP_PARKING?.trim(),
  directions: map?.startsWith('https://') ? map : address
    ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery)
    : undefined,
}

export const phoneUrl = shop.phone && 'tel:' + shop.phone.replace(/[^+0-9]/g, '')
export const whatsappUrl = shop.whatsapp && 'https://wa.me/' + shop.whatsapp

export function mapLinkProps(href: string) {
  return href === shop.directions
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { href }
}

export function openingStatus(date: Date) {
  const hour = Number(new Intl.DateTimeFormat('en-GB', {
    timeZone: shop.timeZone, hour: '2-digit', hourCycle: 'h23',
  }).format(date))
  if (hour < shop.open) return { label: 'Opens today at ' + hourLabel(shop.open), state: 'closed' }
  if (hour >= shop.close) return { label: 'Regular hours ended · Call ahead', state: 'closed' }
  if (hour === shop.close - 1) return { label: 'Closing soon · ' + hourLabel(shop.close), state: 'soon' }
  return { label: 'Open now', state: 'open' }
}
