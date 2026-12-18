import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading, width } from '@/components/common/section-heading'

const offers = [
  { title: 'Mobile repairs', href: '/services', image: '/mobile-shop-hero.webp', layout: 'md:row-span-3' },
  { title: 'Pre-loved phones', href: '/pre-loved', image: '/images/refurbished-phone-editorial.webp', layout: 'md:row-span-2' },
  { title: 'Software help', href: '/software-help', image: '/images/software-help-editorial.webp', layout: 'md:row-span-3' },
  { title: 'Accessories', href: '/accessories', image: '/images/accessories-editorial.webp', layout: 'md:row-span-2' },
]

export function ServicesSection() {
  return (
    <section id="offerings" className={width + ' scroll-mt-24 section-space'}>
      <SectionHeading label="Our services" title="What can we help you with?" />
      <div className="mt-8 grid gap-4 md:auto-rows-[105px] md:grid-cols-[1.15fr_1fr] lg:gap-5">
        {offers.map(({ title, href, image, layout }) => (
          <a data-motion-item key={href} href={href} className={'relative flex min-h-48 items-end overflow-hidden rounded-3xl bg-slate-900 p-5 md:min-h-0 lg:p-8 ' + layout}>
            <Image src={image} alt="" fill sizes="(max-width: 767px) 90vw, 45vw" className="object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-[#05152e]/95 via-[#05152e]/25 to-transparent" />
            <h3 className="relative flex w-full items-center justify-between gap-3 text-2xl font-bold tracking-tight text-white lg:text-3xl">
              {title}
              <ArrowUpRight aria-hidden className="size-11 shrink-0 rounded-full bg-white p-2.5 text-heading" />
            </h3>
          </a>
        ))}
      </div>
    </section>
  )
}
