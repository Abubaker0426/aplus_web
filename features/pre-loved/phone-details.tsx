import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useState } from 'react'
import { Smartphone } from 'lucide-react'
import { priceLabel, batteryLabel, type Device } from './devices'

export function PhoneImage({ device, index = 0 }: { device: Device; index?: number }) {
  const src = device.images[index]
  return src ? (
    <Image src={src} alt={device.model + ' view ' + (index + 1)} fill sizes="(max-width:640px) 90vw, 420px" className="object-contain" />
  ) : (
    <span className="grid h-full place-content-center justify-items-center gap-2 text-slate-500">
      <Smartphone aria-hidden /> Photo unavailable
    </span>
  )
}

export function PhoneDetails({ phone, enquire }: { phone: Device; enquire: (phone: Device) => void }) {
  const [index, setIndex] = useState(0)
  const facts = [
    ['Condition', phone.condition], ['Battery health', batteryLabel(phone.batteryHealth)],
    ['Colour', phone.colour], ['Visible wear', phone.wear], ['Repair history', phone.history],
    ['Box & accessories', phone.included], ['Purchase documents', phone.documents],
    ['Inspection results', phone.inspection], ['Warranty', phone.warranty],
  ]
  return (
    <div className="grid gap-6 p-5 md:grid-cols-2 md:p-8">
      <div>
        <div className="relative aspect-[1.35] overflow-hidden rounded-2xl bg-surface md:aspect-square">
          <PhoneImage device={phone} index={index} />
        </div>
        {phone.images.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {phone.images.map((src, i) => (
              <button key={src} type="button" aria-label={'Show photo ' + (i + 1)} aria-pressed={index === i} onClick={() => setIndex(i)}
                className="relative size-16 cursor-pointer overflow-hidden rounded-xl border-2 border-border aria-pressed:border-blue-700">
                <PhoneImage device={phone} index={i} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-primary-dark">{phone.brand} · {phone.status}</p>
        <h2 className="mt-1 text-3xl font-bold">{phone.model}</h2>
        <p className="mt-1 text-body">{phone.storage} GB storage · {phone.ram} GB RAM</p>
        <p className="my-4 text-2xl font-bold">{priceLabel(phone.price)}</p>
        <dl className="divide-y divide-slate-200 text-sm">
          {facts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-2 gap-3 py-3">
              <dt className="font-semibold">{label}</dt><dd className="text-right wrap-anywhere text-body">{value || 'Ask the shop'}</dd>
            </div>
          ))}
        </dl>
        <Button className="mt-5 w-full" onClick={() => enquire(phone)}>
          {phone.status === 'Sold' ? 'Ask about similar phones' : 'Enquire about this phone'}
        </Button>
      </div>
    </div>
  )
}

export function Comparison({ phones, enquire }: { phones: Device[]; enquire: (phone: Device) => void }) {
  const rows: [string, (phone: Device) => string][] = [
    ['Price', phone => priceLabel(phone.price)], ['Storage', phone => phone.storage + ' GB'],
    ['RAM', phone => phone.ram + ' GB'], ['Battery health', phone => batteryLabel(phone.batteryHealth)],
    ['Condition', phone => phone.condition], ['Warranty', phone => phone.warranty || 'Ask the shop'],
    ['Status', phone => phone.status],
  ]
  return (
    <div className="overflow-x-auto p-4" tabIndex={0}>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Selected phones</caption>
        <thead><tr>
          <th className="sticky left-0 bg-white p-3">Feature</th>
          {phones.map(phone => <th scope="col" className="min-w-36 p-3" key={phone.id}>{phone.model} · {phone.storage} GB</th>)}
        </tr></thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-t border-border">
              <th scope="row" className="sticky left-0 bg-white p-3">{label}</th>
              {phones.map(phone => <td className="p-3" key={phone.id}>{value(phone)}</td>)}
            </tr>
          ))}
          <tr><th className="sticky left-0 bg-white p-3">Contact</th>
            {phones.map(phone => <td key={phone.id}><button className="cursor-pointer p-3 font-bold text-primary-dark" onClick={() => enquire(phone)}>{phone.status === 'Sold' ? 'Ask for similar' : 'Enquire'}</button></td>)}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
