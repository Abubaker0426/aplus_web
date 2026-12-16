import Image from 'next/image'
import { Check } from 'lucide-react'
import { SectionHeading, width } from '@/components/common/section-heading'

export function WhyChooseUs() {
  return (
    <section className={width + ' grid items-center gap-8 section-space md:grid-cols-2 lg:gap-16'}>
      <div data-motion-item className="relative aspect-[1.3] overflow-hidden rounded-3xl">
        <Image src="/images/shop-owner-editorial.webp" fill sizes="(max-width: 767px) 90vw, 42vw" className="object-cover" alt="Inside a mobile phone shop" />
      </div>
      <div>
        <SectionHeading label="Why A-Plus" title="Talk to the people who fix your phone." />
        <ul data-stagger className="mt-6 space-y-4">
          {['We explain the fault and quote before starting work.', 'We help you compare a repair with the cost of replacing your phone.', 'We test the repair with you before you leave.'].map(text => (
            <li className="flex gap-3 leading-relaxed text-slate-700" key={text}>
              <Check aria-hidden className="size-6 shrink-0 rounded-full bg-blue-100 p-1 text-primary-dark" />{text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
