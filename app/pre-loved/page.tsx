import { pageMetadata } from '@/lib/page-metadata'
import { getInventory } from '@/features/pre-loved/inventory'
import { PreLovedCatalog } from '@/features/pre-loved/pre-loved-catalog'

export const metadata = pageMetadata(
  '/pre-loved',
  'Pre-Owned Mobiles in Tirunelveli | A-Plus Mobiles',
  'Browse second-hand phones at A-Plus Mobiles in Palayamkottai. Compare prices, storage and condition, then ask about availability or exchanging your phone.',
)

export default async function PreLovedPage() {
  return <PreLovedCatalog inventory={await getInventory()} />
}
