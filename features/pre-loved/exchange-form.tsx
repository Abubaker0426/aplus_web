import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { models } from '@/lib/phone-models'
import { field } from './phone-filters'
import { width, heading } from '@/components/common/section-heading'

export function ExchangeForm({ enquire }: { enquire: (message: string) => void }) {
  const [brand, setBrand] = useState('')
  return (
    <section id="preloved-exchange" data-reveal className="scroll-mt-24 bg-navy section-space text-white">
      <div className={width + ' grid items-center gap-8 md:grid-cols-[2fr_3fr]'}>
        <div>
          <h2 data-motion-heading className={heading}>Sell or exchange your phone</h2>
          <p data-motion-item className="mt-4 max-w-sm text-blue-100">Share a few details to request a valuation. We’ll confirm the final offer after inspecting your phone in person.</p>
        </div>
        <form data-stagger className="grid gap-4 sm:grid-cols-2" onSubmit={event => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const name = [brand === 'Other' ? '' : brand, String(data.get('model')).trim()].join(' ').trim()
          enquire('Hi A-Plus, I’d like a valuation for my ' + name + ' (' + data.get('storage') + '). Condition: ' + data.get('condition') + '. Original box: ' + data.get('box') + '. Please let me know my sale or exchange options.')
        }}>
          <label className="grid min-w-0 gap-2">Brand
            <select required className={field} value={brand} onChange={e => setBrand(e.target.value)}>
              <option value="" disabled>Select brand</option>
              {Object.keys(models).map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-2">{brand === 'Other' ? 'Brand and model' : 'Model'}
            <input key={brand} className={field} required name="model" maxLength={80} pattern=".*\S.*" placeholder="Enter phone model" list="exchange-models" />
            <datalist id="exchange-models">{models[brand]?.map(model => <option key={model}>{model}</option>)}</datalist>
          </label>
          {[
            ['storage', 'Storage', '32 GB', '64 GB', '128 GB', '256 GB', '512 GB', '1 TB', 'Other / unsure'],
            ['condition', 'Condition', 'Like new', 'Light wear', 'Visible wear', 'Damaged', 'Not working'],
            ['box', 'Original box', 'Yes', 'No'],
          ].map(([name,label,...options]) => (
            <label key={name} className="grid min-w-0 gap-2">{label}
              <select name={name} required defaultValue="" className={field}>
                <option value="" disabled>Choose</option>
                {options.map(value => <option key={value}>{value}</option>)}
              </select>
            </label>
          ))}
          <Button type="submit" className="self-end">Request valuation</Button>
        </form>
      </div>
    </section>
  )
}
