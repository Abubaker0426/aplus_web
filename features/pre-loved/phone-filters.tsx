import type { Device } from './devices'

export const defaults = { brand: '', storage: '', condition: '', battery: '', status: 'Available', budget: '' }
export type Filters = typeof defaults
export const ranges = [
  { label: 'Under ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 – ₹19,999', min: 10000, max: 20000 },
  { label: '₹20,000 – ₹29,999', min: 20000, max: 30000 },
  { label: '₹30,000 – ₹49,999', min: 30000, max: 50000 },
  { label: '₹50,000 and up', min: 50000, max: Infinity },
]
export function inRange(phone: Device, label: string) {
  const range = ranges.find(item => item.label === label)
  return !range || (phone.price !== null && phone.price >= range.min && phone.price < range.max)
}

export function filterPhones(phones: Device[], filters: Filters, query: string, sort: string) {
  const terms = query.trim().toLowerCase().split(/\s+/)
  const result = phones.filter(phone => {
    const name = [phone.brand, phone.model, phone.colour].join(' ').toLowerCase()
    return terms.every(term => name.includes(term))
      && (!filters.status || phone.status === filters.status)
      && (!filters.brand || filters.brand === phone.brand)
      && (!filters.condition || filters.condition === phone.condition)
      && (!filters.storage || phone.storage === Number(filters.storage))
      && (!filters.battery || (phone.batteryHealth ?? 0) >= Number(filters.battery))
      && inRange(phone, filters.budget)
  })
  if (sort) result.sort((a,b) => {
    if (a.price === null || b.price === null) return Number(a.price === null) - Number(b.price === null)
    return sort === 'low' ? a.price - b.price : b.price - a.price
  })
  return result
}

export const field = 'form-control'

export function PhoneFilters({ phones, filters, update }: {
  phones: Device[]
  filters: Filters
  update: (filters: Filters) => void
}) {
  const items: [keyof Filters, string, string[], string][] = [
    ['status', 'Availability', ['Available', 'Sold'], ''],
    ['brand', 'Brand', [...new Set(phones.map(p => p.brand))].sort(), ''],
    ['budget', 'Budget', ranges.filter(range => phones.some(phone => inRange(phone, range.label))).map(range => range.label), ''],
    ['storage', 'Storage', [...new Set(phones.map(p => p.storage))].sort((a,b) => a-b).map(String), ' GB'],
    ['condition', 'Condition', [...new Set(phones.map(p => p.condition))], ''],
    ['battery', 'Battery health', ['80','85','90','95'], '% or more'],
  ]
  return (
    <div data-stagger className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {items.map(([key, label, values, suffix]) => (
        <label className="grid min-w-0 gap-2 text-sm font-semibold" key={key}>{label}
          <select className={field} value={filters[key]} onChange={event => update({ ...filters, [key]: event.target.value })}>
            <option value="">All</option>
            {values.map(value => <option key={value} value={value}>{value}{suffix}</option>)}
          </select>
        </label>
      ))}
    </div>
  )
}
