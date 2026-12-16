'use client'

import { Button } from '@/components/ui/button'
import { heading } from '@/components/common/section-heading'
import { Dialog } from '@/components/ui/dialog'
import { useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check, Clock3, X } from 'lucide-react'
import { shop } from '@/lib/shop-config'
import { ContactForm } from '@/features/contact/contact-form'
import { repairs } from './repairs'
import { RepairArt } from './repair-art'

import { models } from '@/lib/phone-models'

const field = 'form-control mt-2'
const number = shop.whatsapp

export function RepairFinder() {
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [issue, setIssue] = useState('')
  const [message, setMessage] = useState('')
  const picker = useRef<HTMLSelectElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const selected = repairs.find(item => item.id === issue)

  function changeBrand(value: string) {
    if (brand !== value) setModel('')
    setBrand(value)
  }

  function selectRepair(id: string) {
    setIssue(id)
    document.getElementById('finder')?.scrollIntoView()
    const target = !brand ? picker.current : input.current
    target?.focus({ preventScroll: true })
  }

  function requestQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const device = [brand === 'Other' ? '' : brand, model.trim()].join(' ').trim()
    const problem = selected?.title ?? 'a phone issue I need help identifying'
    setMessage('Hi A-Plus, could you quote for ' + problem + ' on my ' + device + '? Please confirm parts, turnaround and warranty options.')
    dialog.current?.showModal()
  }

  return (
    <div className="site-width section-space text-slate-800">
      <section data-reveal aria-labelledby="brand-title">
        <h2 data-motion-heading id="brand-title" className={heading}>Which phone do you have?</h2>
        <p data-motion-item className="mt-2 text-body">Choose your brand. We’ll confirm repair options and parts for your exact model.</p>
        <div data-stagger className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Phone brands">
          {Object.keys(models).map(name => (
            <button type="button" key={name} onClick={() => changeBrand(name)} aria-pressed={name === brand}
              className="flex min-h-11 flex-auto cursor-pointer items-center justify-center gap-1 rounded-xl border border-border bg-white px-3 font-semibold aria-pressed:border-blue-700 aria-pressed:bg-primary-dark aria-pressed:text-white">
              {name === brand && <Check aria-hidden className="size-4" />}{name}
            </button>
          ))}
        </div>
      </section>

      <form data-reveal id="finder" onSubmit={requestQuote} className="mt-7 scroll-mt-24 rounded-3xl bg-navy p-5 text-white md:p-8">
        <h2 data-motion-heading className="text-2xl font-bold tracking-tight md:text-3xl">Find your repair</h2>
        <div data-stagger className="mt-5 grid items-end gap-4 md:grid-cols-[1fr_1.2fr_1.5fr] xl:grid-cols-[1fr_1.15fr_1.6fr_auto]">
          <label className="min-w-0 text-sm font-semibold">Brand
            <select ref={picker} required value={brand} onChange={event => changeBrand(event.target.value)} className={field}>
              <option value="" disabled>Select brand</option>
              {Object.keys(models).map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">{brand === 'Other' ? 'Brand and model' : 'Phone model'}
            <input ref={input} className={field} required maxLength={80} pattern=".*\S.*" list="phone-models"
              placeholder={models[brand]?.[0] || 'Type your model'} value={model} onChange={event => setModel(event.target.value)} />
            <datalist id="phone-models">{models[brand]?.map(name => <option key={name} value={name} />)}</datalist>
          </label>
          <label className="min-w-0 text-sm font-semibold">What needs fixing?
            <select className={field} required value={issue} onChange={event => setIssue(event.target.value)}>
              <option value="" disabled>Select an issue</option>
              {repairs.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
              <option value="unknown">Other / Not sure</option>
            </select>
          </label>
          <Button type="submit" className="md:col-span-3 xl:col-span-1">
            Request a quote <ArrowRight aria-hidden className="size-5" />
          </Button>
        </div>
        <p data-motion-item className="mt-4 text-sm text-blue-100" aria-live="polite">
          {selected?.time === 'Same Day' ? 'Same-day repair may be possible, subject to diagnosis and parts.' : 'Free diagnosis. We’ll confirm the price and timeframe before starting work.'}
        </p>
      </form>

      <Dialog ref={dialog} aria-label="Request a repair quote">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-white px-5 py-2">
          <strong>Repair enquiry</strong>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close enquiry" className="grid size-11 cursor-pointer place-items-center">
            <X aria-hidden />
          </button>
        </div>
        {number && <a className="block bg-emerald-800 p-4 text-center font-bold text-white!" href={'https://wa.me/' + number + '?text=' + encodeURIComponent(message)} target="_blank" rel="noreferrer">Continue on WhatsApp</a>}
        {message && <ContactForm key={message} initialTopic="Phone repair" initialMessage={message} />}
      </Dialog>

      <section data-reveal id="repairs" className="scroll-mt-24 pt-14" aria-labelledby="repair-list-title">
        <h2 data-motion-heading id="repair-list-title" className={heading}>What needs fixing?</h2>
        <p data-motion-item className="mt-2 text-body">Select a repair to fill in the quote request above.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repairs.map(item => (
            <article data-motion-item id={item.id} key={item.id} className="product-card scroll-mt-24 target:ring-2 target:ring-blue-600">
              <RepairArt repair={item} />
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-primary-dark">
                  <Clock3 aria-hidden className="size-4" />{item.time === 'Same Day' ? 'Same-day options' : item.time}
                </p>
                <h3 className="mt-3 card-title">{item.title}</h3>
                <p className="mt-3 mb-6 leading-relaxed text-body">{item.detail}</p>
                <button data-motion-action type="button" onClick={() => selectRepair(item.id)} aria-label={'Select ' + item.title}
                  className="mt-auto flex min-h-12 cursor-pointer items-center justify-between border-t border-border pt-3 font-bold text-primary-dark">
                  Select repair <ArrowRight aria-hidden className="size-5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
