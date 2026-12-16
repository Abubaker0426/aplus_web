import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading, width } from '@/components/common/section-heading'
import { services } from './data/about'

export function WhatWeDo() {
  return (
    <section data-reveal id="what-we-do" className={width + ' scroll-mt-24 section-space'}>
      <SectionHeading label="What we do" title="How can we help?" />
      <div data-stagger className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {services.map(({ title, href, image }) => (
          <a key={href} href={href}>
            <div className="relative aspect-[1.25] overflow-hidden rounded-2xl bg-slate-100">
              <Image alt="" src={image} fill sizes="(max-width: 1023px) 45vw, 22vw" className="object-cover" />
            </div>
            <h3 className="mt-4 flex items-center justify-between gap-1 font-bold tracking-tight sm:text-xl">
              {title}<ArrowUpRight aria-hidden className="size-5 shrink-0 text-primary-dark" />
            </h3>
          </a>
        ))}
      </div>
    </section>
  )
}
