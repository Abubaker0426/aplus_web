import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { models } from '@/lib/phone-models'
import { categories } from './data/products'

export const field = 'form-control'

export function CompatibilityFinder({ enquire }: { enquire: (text: string) => void }) {
  const [brand, setBrand] = useState('')
  return (
    <section id="compatibility" data-reveal className="scroll-mt-24 rounded-3xl bg-navy p-6 text-white lg:p-10">
      <h2 data-motion-heading className="text-3xl font-bold tracking-tight">Will it fit my phone?</h2>
      <p data-motion-item className="mt-2 text-blue-100">Send your model to the shop and we’ll check compatible options and prices.</p>
      <form data-stagger className="mt-6 grid items-end gap-4 sm:grid-cols-2 xl:grid-cols-4" onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const phone = [brand === 'Other' ? '' : brand, String(data.get('model')).trim()].join(' ').trim()
        enquire('Hi A-Plus, I’m looking for ' + data.get('category') + ' for my ' + phone + '. Which options fit, and what are the current prices and availability?')
      }}>
        <label className="grid min-w-0 gap-2 font-semibold">Phone brand
          <select className={field} required value={brand} onChange={e => setBrand(e.target.value)}>
            <option value="" disabled>Choose brand</option>
            {Object.keys(models).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="grid min-w-0 gap-2 font-semibold">{brand === 'Other' ? 'Brand and model' : 'Phone model'}
          <input key={brand} className={field} required name="model" list="accessory-models" maxLength={80} pattern=".*\S.*" placeholder={models[brand]?.[0] ?? 'Type your model'} />
          <datalist id="accessory-models">{models[brand]?.map(name => <option key={name} value={name} />)}</datalist>
        </label>
        <label className="grid min-w-0 gap-2 font-semibold">Accessory type
          <select name="category" className={field} defaultValue="" required>
            <option value="" disabled>Choose accessory</option>
            {categories.map(name => <option key={name}>{name}</option>)}
            <option>Other accessories</option>
          </select>
        </label>
        <Button type="submit">Ask about compatibility</Button>
      </form>
    </section>
  )
}
