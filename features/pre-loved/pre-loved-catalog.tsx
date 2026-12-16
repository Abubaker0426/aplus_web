'use client'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BatteryFull, CheckCircle2, Search, ShieldCheck, SlidersHorizontal, Smartphone, X } from 'lucide-react'
import { PageHero } from '@/components/common/page-hero'
import { ScrollReveal } from '@/components/common/scroll-reveal'
import { shop } from '@/lib/shop-config'
import { ContactForm } from '@/features/contact/contact-form'
import { type Device, type Inventory } from './devices'
import { defaults, field, filterPhones, inRange, PhoneFilters, ranges } from './phone-filters'
import { PhoneCard } from './phone-card'
import { PhoneDetails, Comparison } from './phone-details'
import { BuyingGuide, PurchaseHelp } from './buying-guide'
import { heading, width } from '@/components/common/section-heading'
import { ExchangeForm } from './exchange-form'

type Panel = { type: 'details'; phone: Device } | { type: 'compare' } | { type: 'filters' } | { type: 'contact'; message: string; exchange: boolean }

const titles = { details: 'Phone details', compare: 'Compare phones', filters: 'Filter phones', contact: 'Pre-loved phone enquiry' }
const whatsapp = shop.whatsapp

export function PreLovedCatalog({ inventory }: { inventory: Inventory }) {
  const { devices, source } = inventory
  const [filters, setFilters] = useState(defaults)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('')
  const [selected, setSelected] = useState<Device[]>([])
  const [panel, setPanel] = useState<Panel | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = filterPhones(devices, filters, query, sort)
  const budgets = ranges.filter(range => devices.some(phone => phone.status === 'Available' && inRange(phone, range.label)))

  useEffect(() => {
    if (!panel || !dialog.current) return
    const node = dialog.current
    if (!node.open) node.showModal()
    node.scrollTop = 0
    node.querySelector('button')?.focus({ preventScroll: true })
  }, [panel])

  function reset(budget = '') {
    setFilters({ ...defaults, budget })
    setQuery('')
    setSort('')
  }

  function contact(message: string, exchange = false) {
    setPanel({ type: 'contact', message, exchange })
  }

  function enquire(phone: Device) {
    const name = phone.brand + ' ' + phone.model + ' (' + phone.storage + ' GB, ' + phone.condition + ')'
    contact(phone.status === 'Sold'
      ? 'Hi A-Plus, do you have any phones similar to the ' + name + '?'
      : 'Hi A-Plus, I’m interested in the ' + name + ' [ref ' + phone.id + ']. Please confirm availability, price, inspection results and warranty. Could you call me back?')
  }

  function toggle(phone: Device) {
    setSelected(current => current.includes(phone)
      ? current.filter(item => item !== phone)
      : current.length < 3 ? [...current, phone] : current)
  }

  return (
    <ScrollReveal staggerItems>
      <PageHero label="Pre-loved phones" title="Find your next" accent="pre-loved phone."
        description="Compare prices, battery health and condition. Shortlist up to three phones or ask us what yours is worth."
        action={{ label: 'Browse phones', href: '#preloved-catalog' }}
        carousel={{
          label: 'Pre-loved phones',
          slides: [
            { title: 'Browse phones', href: '#preloved-catalog', icon: <Smartphone aria-hidden /> },
            { title: 'Five checks before buying', href: '#inspection-section', icon: <ShieldCheck aria-hidden /> },
            { title: 'Exchange your phone', href: '#preloved-exchange', icon: <ArrowRight aria-hidden /> },
          ],
        }}
        image="/images/refurbished-phone-editorial.webp"
      />
      <div className="border-b border-border bg-surface">
        <div data-stagger className={width + ' flex flex-wrap justify-between gap-4 py-5 text-sm font-semibold'}>
          <a href="#preloved-catalog" className="flex items-center gap-2"><BatteryFull aria-hidden className="text-primary-dark" />Compare battery health</a>
          <a href="#inspection-section" className="flex items-center gap-2"><CheckCircle2 aria-hidden className="text-primary-dark" />Inspection checklist</a>
          <a href="#preloved-exchange" className="flex items-center gap-2"><Smartphone aria-hidden className="text-primary-dark" />Exchange your phone</a>
        </div>
      </div>

      <div className={width + ' pt-10'}>
        {source === 'sample' && <p data-motion-item className="mb-6 rounded-xl bg-amber-50 p-4 font-medium text-amber-950">Sample listings and photos. Ask the shop to confirm actual stock, prices and inspection results.</p>}
        {!!budgets.length && (
          <section data-reveal>
            <h2 data-motion-heading className={heading}>Shop by budget</h2>
            <div data-stagger className="mt-5 flex flex-wrap gap-3">
              {budgets.map(({label}) => (
                <button key={label} aria-pressed={filters.budget === label} className="flex min-h-16 flex-auto cursor-pointer items-center justify-between gap-4 rounded-2xl bg-tint px-5 font-bold text-blue-900 aria-pressed:bg-primary-dark aria-pressed:text-white"
                  onClick={() => {
                    reset(filters.budget === label ? '' : label)
                    document.getElementById('preloved-catalog')?.scrollIntoView()
                  }}>
                  {label}<ArrowRight aria-hidden className="size-5" />
                </button>
              ))}
            </div>
          </section>
        )}

        <section data-reveal id="preloved-catalog" className="scroll-mt-24 border-b border-border section-space">
          <h2 data-motion-heading className={heading}>Browse phones</h2>
          <div data-stagger className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr]">
            <label className="relative col-span-2 md:col-span-1">
              <Search aria-hidden className="absolute top-3.5 left-3 size-5 text-slate-500" />
              <input type="search" aria-label="Search phones" className={field + ' pl-10!'} placeholder="Search by brand or model" value={query} onChange={event => setQuery(event.target.value)} />
            </label>
            <button onClick={() => setPanel({type:'filters'})} className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 font-semibold md:hidden">
              <SlidersHorizontal aria-hidden className="size-4" /> Filters
            </button>
            <select aria-label="Sort phones" className={field} value={sort} onChange={event => setSort(event.target.value)}>
              <option value="">Default order</option><option value="low">Price low to high</option><option value="high">Price high to low</option>
            </select>
          </div>
          <div className="mt-5 hidden md:block"><PhoneFilters phones={devices} filters={filters} update={setFilters} /></div>
          <div data-motion-item className="my-4 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <p role="status">{visible.length} {visible.length === 1 ? 'phone' : 'phones'} · {filters.status || 'All statuses'}{filters.budget && ' · ' + filters.budget}</p>
            <button className="min-h-11 cursor-pointer text-primary-dark" onClick={() => reset()}>Reset filters</button>
          </div>

          {!!selected.length && (
            <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300 sticky top-[70px] z-10 mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-navy p-3 text-white shadow-lg md:top-[86px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm" aria-live="polite">{selected.length} of 3</span>
                {selected.map(phone => (
                  <button key={phone.id} aria-label={'Remove ' + phone.model} className="flex min-h-9 cursor-pointer items-center gap-1 rounded-xl bg-white/15 px-2 text-sm" onClick={() => toggle(phone)}>
                    {phone.model}<X aria-hidden className="size-4" />
                  </button>
                ))}
              </div>
              <Button disabled={selected.length < 2} size="sm" onClick={() => setPanel({type:'compare'})}>Compare phones</Button>
            </div>
          )}
          <div data-motion-list className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map(phone => (
              <PhoneCard key={phone.id} phone={phone} selected={selected.includes(phone)} full={selected.length >= 3}
                view={() => setPanel({type:'details',phone})} enquire={() => enquire(phone)} compare={() => toggle(phone)} />
            ))}
          </div>
          {!visible.length && (
            <div className="rounded-2xl bg-surface p-8 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
              <p>{source === 'offline' ? 'Inventory is temporarily unavailable.' : !devices.length ? 'No phones listed yet. Ask us about incoming stock.' : 'No phones match this selection.'}</p>
              <button className="mt-3 min-h-11 cursor-pointer font-bold text-primary-dark" onClick={() => contact('Hi A-Plus, could you help me find a pre-loved phone? ' + query.slice(0,100))}>Ask about stock</button>
            </div>
          )}
        </section>
      </div>

      <BuyingGuide />
      <ExchangeForm enquire={message => contact(message, true)} />
      <PurchaseHelp />

      {panel && (
        <Dialog ref={dialog} aria-label={titles[panel.type]} onClose={() => setPanel(null)}>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-white px-5 py-2">
            <strong>{titles[panel.type]}{source === 'sample' && ['details','compare'].includes(panel.type) && ' · Sample'}</strong>
            <button aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-full bg-slate-100"><X aria-hidden /></button>
          </div>
          {panel.type === 'filters' && (
            <div className="p-5">
              <PhoneFilters phones={devices} filters={filters} update={setFilters} />
              <div className="mt-6 flex justify-between">
                <button onClick={() => reset()}>Reset filters</button>
                <Button onClick={() => dialog.current?.close()}>Show results ({visible.length})</Button>
              </div>
            </div>
          )}
          {panel.type === 'details' && <PhoneDetails phone={panel.phone} enquire={enquire} />}
          {panel.type === 'compare' && <Comparison phones={selected} enquire={enquire} />}
          {panel.type === 'contact' && (
            <>
              {whatsapp && <a className="block bg-emerald-800 p-4 text-center font-bold text-white!" href={'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(panel.message)} target="_blank" rel="noreferrer">Continue on WhatsApp</a>}
              <ContactForm initialTopic={panel.exchange ? 'Sell or exchange a phone' : 'Pre-loved phone'} initialMessage={panel.message} />
            </>
          )}
        </Dialog>
      )}
    </ScrollReveal>
  )
}
