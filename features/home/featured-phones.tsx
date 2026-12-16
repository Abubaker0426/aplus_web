'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { priceLabel, batteryLabel, type Inventory } from '../pre-loved/devices'
import { SectionHeading, width } from '@/components/common/section-heading'

export function FeaturedPhones({ inventory }: { inventory: Inventory }) {
  const phones = inventory.devices.filter(device => device.status === 'Available')
  const list = useRef<HTMLUListElement>(null)
  if (!phones.length) return null
  function scroll(direction: number) {
    const track = list.current
    if (!track?.firstElementChild) return
    track.scrollBy({
      left: direction * (track.firstElementChild.clientWidth + 16),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <section className={width + ' section-space'}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading label="Pre-loved phones" title="Find your next phone." />
        <div data-motion-action className="flex gap-2">
          {[-1, 1].map(direction => (
            <button type="button" key={direction} aria-label={direction < 0 ? 'Previous phone' : 'Next phone'}
              onClick={() => scroll(direction)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-slate-300">
              {direction < 0 ? <ArrowLeft aria-hidden /> : <ArrowRight aria-hidden />}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm text-body">{inventory.source === 'sample' && 'Sample listings. '}Confirm prices and stock with the shop.</p>
      <ul data-stagger ref={list} className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto py-2 [scrollbar-width:none]">
        {phones.map(phone => (
          <li key={phone.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
            <a href={'/pre-loved#' + phone.id} className="block rounded-3xl border border-border p-4 focus-visible:outline-offset-[-4px]!">
              <div className="relative aspect-[1.35] overflow-hidden rounded-2xl bg-surface">
                <Image src={phone.images[0] || '/images/refurbished-phone-editorial.webp'} alt={phone.images.length ? phone.model : 'Phone selection'} fill sizes="(max-width: 640px) 75vw, 30vw" className="object-contain" />
              </div>
              <h3 className="mt-5 flex justify-between text-2xl font-bold">{phone.model}<ArrowUpRight aria-hidden /></h3>
              <p className="mt-1 text-sm text-body">{phone.storage} GB · {batteryLabel(phone.batteryHealth)} battery health</p>
              <p className="mt-4 text-xl font-bold text-primary-dark">{priceLabel(phone.price)}</p>
            </a>
          </li>
        ))}
      </ul>
      <a data-motion-action href="/pre-loved" className="mt-5 inline-flex items-center gap-2 font-bold">Browse all phones <ArrowRight aria-hidden className="size-5" /></a>
    </section>
  )
}
