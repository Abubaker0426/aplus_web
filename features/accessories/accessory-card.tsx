import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Accessory } from './data/products'

type Props = { product: Accessory; view: () => void; enquire: () => void }

export function AccessoryCard({ product, view, enquire }: Props) {
  return (
    <article data-motion-item className="product-card">
      <button type="button" onClick={view} aria-label={'View ' + product.name} className="relative aspect-[1.45] cursor-pointer overflow-hidden focus-visible:outline-offset-[-4px]!">
        <Image alt={product.alt} src={product.image} fill sizes="(max-width:639px) 90vw, (max-width:1023px) 45vw, 29vw" className="object-cover" />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold tracking-widest text-primary-dark uppercase">{product.brand}</p>
        <h3 className="mt-2 card-title">{product.name}</h3>
        <p className="mt-2 mb-5 text-[15px] leading-relaxed text-body">{product.highlight}</p>
        <div className="mt-auto">
          <p className="text-sm font-semibold text-body">{[product.price, product.stock].filter(Boolean).join(' · ') || 'Ask for price and availability'}</p>
          <div data-motion-action className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
            <button type="button" onClick={view} className="flex min-h-11 cursor-pointer items-center gap-1 text-sm font-bold">
              View details <ArrowUpRight aria-hidden className="size-4" />
            </button>
            <Button type="button" onClick={enquire} size="sm">Enquire</Button>
          </div>
        </div>
      </div>
    </article>
  )
}
