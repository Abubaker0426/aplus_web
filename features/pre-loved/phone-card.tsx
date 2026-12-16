import { Button } from '@/components/ui/button'
import { BatteryFull } from 'lucide-react'
import { PhoneImage } from './phone-details'
import { priceLabel, batteryLabel, type Device } from './devices'

type Props = {
  phone: Device
  selected: boolean
  full: boolean
  view: () => void
  enquire: () => void
  compare: () => void
}

export function PhoneCard({ phone, selected, full, view, enquire, compare }: Props) {
  const sold = phone.status === 'Sold'
  return (
    <article data-motion-item id={phone.id} className="product-card scroll-mt-28 target:ring-2 target:ring-blue-600">
      <button type="button" onClick={view} aria-label={'View ' + phone.model} className="relative aspect-[1.4] cursor-pointer bg-surface focus-visible:outline-offset-[-4px]!">
        <PhoneImage device={phone} />
        <span className={'absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold ' + (sold ? 'bg-slate-800 text-white' : 'bg-emerald-100 text-emerald-900')}>{phone.status}</span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold tracking-widest text-primary-dark uppercase">{phone.brand}</p>
        <h3 className="mt-1 card-title">{phone.model}</h3>
        <p className="mt-1 text-body">{phone.storage} GB · {phone.ram} GB RAM{phone.colour && ' · ' + phone.colour}</p>
        <div className="my-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1.5"><BatteryFull aria-hidden className="size-5" />{batteryLabel(phone.batteryHealth)} health</span>
          <span className="rounded-lg bg-tint px-2 py-1.5 text-blue-800">{phone.condition}</span>
        </div>
        <p className="mt-auto text-2xl font-bold">{sold ? 'Sold' : priceLabel(phone.price)}</p>
        <div data-motion-action className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
          <button onClick={view} className="min-h-11 flex-1 cursor-pointer rounded-xl border border-slate-300 px-2">View details</button>
          <Button onClick={enquire} size="sm" className="flex-1">{sold ? 'Find similar' : 'Enquire'}</Button>
        </div>
        <label className="mt-3 flex min-h-10 cursor-pointer items-center gap-2 text-sm font-semibold has-disabled:opacity-60">
          <input type="checkbox" className="size-5 accent-blue-700" checked={selected} disabled={full && !selected} onChange={compare} />
          {selected ? 'Added to comparison' : 'Add to compare'}
        </label>
      </div>
    </article>
  )
}
