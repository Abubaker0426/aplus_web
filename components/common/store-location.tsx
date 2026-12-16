'use client'

import { useState } from 'react'
import { ArrowUpRight, Copy, MapPin } from 'lucide-react'
import { mapLinkProps, shop, phoneUrl, whatsappUrl } from '@/lib/shop-config'
import { OpeningStatus } from './opening-status'
import { heading, width } from './section-heading'

export function StoreLocation() {
  const [copy, setCopy] = useState('')
  const { address, directions, phone, landmark, parking } = shop

  async function copyAddress() {
    if (!address) return
    try {
      await navigator.clipboard.writeText(address)
      setCopy('Address copied')
    } catch {
      setCopy('Select the address above to copy it manually.')
    }
  }

  return (
    <section data-reveal id="visit" className="scroll-mt-24 bg-primary-dark section-space text-white">
      <div data-stagger className={width + ' grid items-center gap-8 md:grid-cols-2'}>
        <div>
          <OpeningStatus />
          <h2 className={heading + ' mt-3'}>Visit {shop.name}</h2>
          <p className="mt-4">Open every day, {shop.hours}, including holidays.</p>
          <p className="mt-2">Need to visit earlier or later? Call ahead to arrange a time.</p>
          {address && <address className="mt-5 font-semibold not-italic select-text">{address}</address>}
          {landmark && <p className="mt-2">Nearby landmark · {landmark}</p>}
          {parking && <p className="mt-2">Parking · {parking}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-4 font-semibold">
            {phoneUrl && <a href={phoneUrl}>Call {phone}</a>}
            {whatsappUrl && <a href={whatsappUrl}>WhatsApp us</a>}
            {address && <button type="button" onClick={copyAddress} className="flex min-h-11 cursor-pointer items-center gap-2"><Copy aria-hidden className="size-4" /> Copy address</button>}
          </div>
          <p role="status">{copy}</p>
          <a data-motion-action {...mapLinkProps(directions ?? '/contact#callback')} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-800!">
            {directions ? 'Get directions' : 'Request a call'} <ArrowUpRight aria-hidden className="size-5" />
          </a>
        </div>
        {address ? (
          <iframe title={shop.name + ' location'} loading="lazy" className="h-72 w-full rounded-2xl border-0"
            src={'https://maps.google.com/maps?output=embed&q=' + encodeURIComponent(shop.mapQuery)} />
        ) : (
          <a href="/contact#directions" className="flex items-center gap-4 rounded-2xl bg-blue-800 p-6 text-lg font-semibold">
            <MapPin aria-hidden /> Ask for directions <ArrowUpRight aria-hidden className="ml-auto" />
          </a>
        )}
      </div>
    </section>
  )
}
