'use client'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { shop } from '@/lib/shop-config'
import { ContactForm } from '@/features/contact/contact-form'
import type { Accessory } from './data/products'

export type Panel = { product: Accessory } | { message: string }

const number = shop.whatsapp

export function AccessoryDialog({ panel, close, enquire }: {
  panel: Panel
  close: () => void
  enquire: (item: Accessory) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const product = 'product' in panel ? panel.product : null

  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    node.scrollTop = 0
    node.querySelector('button')?.focus({ preventScroll: true })
  }, [panel])

  return (
    <Dialog ref={dialog} onClose={close} aria-label={product ? product.name : 'Accessory enquiry'}>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-white px-5 py-2">
        <strong>{product ? 'Product details' : 'Accessory enquiry'}</strong>
        <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-full bg-slate-100"><X aria-hidden /></button>
      </div>
      {product && (
        <div className="grid gap-6 p-5 md:grid-cols-2 md:p-8">
          <div className="relative min-h-48 overflow-hidden rounded-2xl">
            <Image src={product.image} fill sizes="(max-width:767px) 90vw, 420px" alt={product.alt} className="object-contain" />
          </div>
          <div>
            <p className="font-semibold text-primary-dark">{product.brand} · {product.category}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">{product.name}</h2>
            <p className="mt-3 text-body">{product.highlight}</p>
            <dl className="my-5 divide-y divide-slate-200 text-sm">
              {[
                ['Price', product.price ?? 'Request a quote'],
                ['Stock', product.stock ?? 'Check with the shop'],
                ['Compatibility', product.compatibility ?? 'Share your phone model'],
                ['Colours', product.colours ?? 'Ask about options'],
                ['Warranty', product.warranty ?? 'Confirm before purchase'],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-3"><dt className="font-semibold">{term}</dt><dd className="text-right text-body">{value}</dd></div>
              ))}
            </dl>
            <Button type="button" onClick={() => enquire(product)} className="w-full">Ask about this product</Button>
          </div>
        </div>
      )}
      {'message' in panel && (
        <>
          {number && <a className="block bg-emerald-800 p-4 text-center font-bold text-white!" href={'https://wa.me/' + number + '?text=' + encodeURIComponent(panel.message)} target="_blank" rel="noreferrer">Continue on WhatsApp</a>}
          <ContactForm initialTopic="Accessories" initialMessage={panel.message} />
        </>
      )}
    </Dialog>
  )
}
