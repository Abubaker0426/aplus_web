import { getInventory } from '@/features/pre-loved/inventory'
import { PreLovedCatalog } from '@/features/pre-loved/pre-loved-catalog'

export const metadata = {
  title: 'Pre-Loved Mobiles | A-Plus Mobiles',
  description: 'Compare pre-loved phones by budget, storage, battery health and condition. Ask A-Plus Mobiles about availability or exchanging your phone.',
}

export default async function PreLovedPage() {
  return <PreLovedCatalog inventory={await getInventory()} />
}
