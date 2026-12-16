'use client'

import { Button } from '@/components/ui/button'
import { heading } from '@/components/common/section-heading'
import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { AccessoryCard } from './accessory-card'
import { AccessoryDialog, type Panel } from './accessory-dialog'
import { CompatibilityFinder, field } from './compatibility-finder'
import { brands, categories, featured, products, type Accessory } from './data/products'

const defaults = { category: '', brand: '', query: '', sort: '' }

export function AccessoryCatalog() {
  const [filters, setFilters] = useState(defaults)
  const [panel, setPanel] = useState<Panel | null>(null)
  const { category, brand, query, sort } = filters
  const terms = query.trim().toLowerCase().split(/\s+/)
  const visible = products.filter(item => {
    const text = [item.name, item.brand, item.category, item.highlight].join(' ').toLowerCase()
    return (!category || item.category === category) && (!brand || item.brand === brand)
      && terms.every(term => text.includes(term))
  })
  if (sort === 'name') visible.sort((a, b) => a.name.localeCompare(b.name))
  if (sort === 'brand') visible.sort((a, b) => a.brand.localeCompare(b.brand))

  function browse(selection: Partial<typeof defaults>) {
    setFilters({ ...defaults, ...selection })
    const catalog = document.getElementById('accessories-catalog')
    catalog?.focus({ preventScroll: true })
    catalog?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  function enquire(product: Accessory) {
    setPanel({ message: 'Hi A-Plus, I’m interested in the ' + product.brand + ' ' + product.name + '. Could you confirm the price, stock and compatibility with my phone?' })
  }

  return (
    <div className="site-width section-space">
      <section data-reveal id="categories" className="scroll-mt-24">
        <h2 data-motion-heading className={heading}>Shop by category</h2>
        <div data-stagger className="mt-6 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map(name => {
            const item = products.find(product => product.category === name)
            if (!item) return null
            return (
              <button type="button" key={name} onClick={() => browse({ category: name })} className="flex cursor-pointer flex-col items-center gap-3 text-sm font-semibold">
                <span className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image alt="" src={item.image} fill sizes="(max-width: 639px) 28vw, 14vw" className="object-cover" />
                </span>
                {name}
              </button>
            )
          })}
        </div>
      </section>

      <section data-reveal className="mt-12 grid overflow-hidden rounded-3xl bg-[#eaf2ff] md:grid-cols-[1.2fr_1fr]">
        <div className="self-center p-7 lg:p-12">
          <p className="text-xs font-bold tracking-widest text-primary-dark uppercase">Featured accessory · {featured.brand}</p>
          <h2 data-motion-heading className="mt-4 max-w-sm text-4xl leading-tight font-bold tracking-tight lg:text-5xl">{featured.name}</h2>
          <p data-motion-item className="mt-3 text-body">{featured.highlight}</p>
          <Button data-motion-action type="button" onClick={() => setPanel({ product: featured })} className="mt-6">
            View details <ArrowUpRight aria-hidden className="size-5" />
          </Button>
        </div>
        <div className="relative min-h-56"><Image src={featured.image} alt={featured.alt} fill sizes="(max-width:767px) 90vw, 42vw" className="object-cover" /></div>
      </section>

      <section data-reveal id="accessories-catalog" tabIndex={-1} aria-labelledby="catalog-title" className="mt-14 scroll-mt-28">
        <h2 data-motion-heading id="catalog-title" className={heading}>Browse accessories</h2>
        <div data-stagger className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1.3fr_1fr_1fr]">
          <label className="relative col-span-2 lg:col-span-1">
            <Search aria-hidden className="absolute top-3.5 left-3 size-5 text-slate-500" />
            <input aria-label="Search accessories" type="search" placeholder="Search products or brands" value={query}
              onChange={e => setFilters({ ...filters, query: e.target.value })} className={field + ' pl-10!'} />
          </label>
          <select aria-label="Filter by category" className={field + ' col-span-2 lg:col-span-1'} value={category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map(name => <option key={name}>{name}</option>)}
          </select>
          <select aria-label="Filter by brand" className={field} value={brand} onChange={e => setFilters({ ...filters, brand: e.target.value })}>
            <option value="">All brands</option>
            {brands.map(name => <option key={name}>{name}</option>)}
          </select>
          <select aria-label="Sort products" className={field} value={sort} onChange={e => setFilters({ ...filters, sort: e.target.value })}>
            <option value="">Featured</option>
            <option value="name">Name A–Z</option>
            <option value="brand">Brand A–Z</option>
          </select>
        </div>
        <div data-motion-item className="flex min-h-16 items-center justify-between text-sm">
          <span role="status">{visible.length} {visible.length === 1 ? 'product' : 'products'}</span>
          <button type="button" className="min-h-11 cursor-pointer font-bold text-primary-dark" onClick={() => setFilters(defaults)}>Reset filters</button>
        </div>
        <div data-motion-list className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(product => (
            <AccessoryCard key={product.name} product={product} view={() => setPanel({ product })} enquire={() => enquire(product)} />
          ))}
        </div>
        {!visible.length && (
          <div className="rounded-2xl bg-surface p-8 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
            <p>No matches. Try a different search or ask us to check the shop.</p>
            <button className="mt-3 min-h-11 cursor-pointer font-semibold text-primary-dark" onClick={() => setPanel({ message: 'Can you check availability for ' + [brand, category, query.trim()].filter(Boolean).join(' ').slice(0, 200) + '?' })}>Ask the shop</button>
          </div>
        )}
      </section>

      <section data-reveal id="accessory-brands" className="my-14 flex scroll-mt-24 flex-wrap items-center justify-between gap-5 border-y border-border py-8">
        <h2 data-motion-heading className="text-2xl font-bold tracking-tight">Browse by brand</h2>
        <div data-stagger className="flex flex-wrap gap-3">
          {brands.map(name => (
            <button type="button" key={name} onClick={() => browse({ brand: name })} className="min-h-11 cursor-pointer rounded-full bg-slate-100 px-5 font-bold">{name}</button>
          ))}
        </div>
      </section>
      <CompatibilityFinder enquire={message => setPanel({ message })} />
      {panel && <AccessoryDialog panel={panel} close={() => setPanel(null)} enquire={enquire} />}
    </div>
  )
}
